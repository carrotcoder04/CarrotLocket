// Khung photobooth riêng: nhận request (my_*) -> ghi nhớ; khi máy chủ báo lỗi -> đổi thành kết quả thành công.
var KEY = "pb_own_last";
// Bật (true) để hiện thông báo Surge khi chụp photobooth (tiến độ x/4 và ảnh xem trước).
var NOTIFY = false;
// Máy chủ ghép ảnh (dùng để tạo ảnh xem trước trong thông báo khi đang chụp dở)
var COMPOSE = "https://carrotlocket-compose-server.vercel.app/api/compose";
var MULTI = {
  my_pink_4cell: 4,
  my_hello_kitty_4cell: 4,
  my_noel_4cell: 4,
  my_new_year_2027: 3,
  my_tet_dinh_mui_4cell: 4,
  my_y2k_4cell: 4,
  my_film_strip_3cell: 3,
  pb_khung3_christmas1: 3,
  pb_khung3_christmas2: 3,
  pb_khung3_christmas3: 3,
  pb_khung3_da_bao: 3,
  pb_khung3_daily_us: 3,
  pb_khung3_google: 3,
  pb_khung3_hoi_ban_than: 4,
  pb_khung3_pixel1: 3,
  pb_khung4_cham_bi: 4,
  pb_khung4_cham_bi_den: 4,
  pb_khung4_denim_ripped_2x2: 4,
  pb_khung4_film: 4,
  pb_khung4_foto_lush: 4,
  pb_khung4_happy_birthday: 4,
  pb_khung4_happy_snap: 4,
  pb_khung4_koala_may_xanh: 4,
  pb_khung4_kuromi_no_tim: 4,
  pb_khung4_likeble: 4,
  pb_khung4_shin1: 4,
  pb_khung4_shin2: 4,
  pb_khung4_shin3: 4,
  pb_khung4_sky_diary: 4,
  pb_khung4_smile: 4,
  pb_khung4_so_cool: 4
};      // khung nhiều ô: số ảnh cần chụp
var RESET_MS = 120000;           // quá thời gian này giữa 2 lần chụp thì bắt đầu vòng mới
function b64url(raw) {
  var C = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  var bytes = unescape(encodeURIComponent(raw)), out = "", i = 0;
  for (; i < bytes.length; i += 3) {
    var n = (bytes.charCodeAt(i) << 16) | ((bytes.charCodeAt(i + 1) || 0) << 8) | (bytes.charCodeAt(i + 2) || 0);
    out += C[(n >> 18) & 63] + C[(n >> 12) & 63] + (i + 1 < bytes.length ? C[(n >> 6) & 63] : "") + (i + 2 < bytes.length ? C[n & 63] : "");
  }
  return out;
}
// Số ảnh cần chụp: lấy từ MULTI nếu có, không thì đoán từ tên khung (pb_khung4_* = 4 ảnh...).
// Phản hồi "thành công" giả cho Locket, trỏ tới link sẽ được chuyển hướng sang máy chủ ghép ảnh.
function okResponse(k) {
  var name = "pb_" + String(Math.floor(Date.now() / 1000)) + "_" + hex(16) + ".jpg";
  var url = "https://api.locketcamera.com/media/" + name + "?k=" + k;
  var o = { outputUrl: url, output_url: url, url: url };
  return { result: { status: 200, data: o, outputUrl: url, output_url: url, url: url } };
}
function needOf(id) {
  if (MULTI[id]) return MULTI[id];
  var m = /^pb_khung([234])_/.exec(String(id || ""));
  return m ? Number(m[1]) : 1;
}
function hex(n) { var s = ""; while (s.length < n) s += Math.floor(Math.random() * 16).toString(16); return s; }

if (typeof $response === "undefined") {
  // ---- request ----
  var body = {};
  try { body = JSON.parse($request.body || "{}"); } catch (e) { body = {}; }
  var d = body.data || {};
  var id = String(d.filter_id || "");
  var val = "";
  if (/^(?:my_|cmt_|pb_khung[134]_|trend_)[A-Za-z0-9_]+$/.test(id) && d.image_url) {
    var list = [d.image_url];
    var n = needOf(id);
    if (n > 1) {
      var prev = null;
      try { prev = JSON.parse($persistentStore.read("pb_multi_" + id) || "null"); } catch (e) { prev = null; }
      list = (prev && prev.u && prev.u.length < n && Date.now() - prev.t < RESET_MS) ? prev.u.concat([d.image_url]) : [d.image_url];
      try { $persistentStore.write(JSON.stringify({ t: Date.now(), u: list }), "pb_multi_" + id); } catch (e) {}
    }
    val = JSON.stringify({ t: Date.now(), u: list, f: id });
  }
  try { $persistentStore.write(val, KEY); } catch (e) {}
  $done({});
} else {
  // ---- response ----
  var saved = "";
  try { saved = $persistentStore.read(KEY) || ""; } catch (e) {}
  var p = null;
  try { p = saved ? JSON.parse(saved) : null; } catch (e) { p = null; }
  if (!p || Date.now() - p.t > 120000) {
    $done({});
  } else if (!Array.isArray(p.u) || !p.u.length) {
    $done({});
  } else if (p.u.length < needOf(p.f)) {
    // Khung nhiều ô, chưa đủ ảnh: trả ảnh xem trước (ô chưa chụp để xám) để Locket hiện tiến độ.
    // Bấm Huỷ/X để quay lại camera rồi chụp tiếp (trong 2 phút); đủ ảnh thì trả ảnh hoàn chỉnh.
    var needM = needOf(p.f);
    try { $persistentStore.write("", KEY); } catch (e) {}
    var pv = COMPOSE + "?k=" + b64url(JSON.stringify({ u: p.u, f: p.f, p: 1 }));
    if (NOTIFY) try {
      $notification.post("📸 Đã chụp " + p.u.length + "/" + needM + " ảnh", p.f,
        "Bấm Huỷ trong Locket rồi chụp tiếp (còn " + (needM - p.u.length) + " ảnh, trong 2 phút). Đừng gửi ảnh còn ô xám.",
        { "media-url": pv, "auto-dismiss": 30 });
    } catch (e) {}
    $done({ body: JSON.stringify(okResponse(b64url(JSON.stringify({ u: p.u, f: p.f, p: 2 })))) });
  } else {
    try { $persistentStore.write("", KEY); } catch (e) {}
    var k = b64url(JSON.stringify({ u: p.u, f: p.f }));
    var res = okResponse(k);
    if (NOTIFY) try {
      var need = needOf(p.f);
      var fin = COMPOSE + "?k=" + k;
      $notification.post("✅ Đã ghép xong", p.f + (need > 1 ? " · " + need + " ảnh" : ""), "Ảnh đang được tải về Locket",
        { "media-url": fin, "auto-dismiss": 30 });
    } catch (e) {}
    $done({ body: JSON.stringify(res) });
  }
}
