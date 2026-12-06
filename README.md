# CarrotLocket

Module Surge: mở khoá Locket Gold, thêm khung photobooth riêng, chặn quảng cáo YouTube và Spotify.
Tác giả: CarrotCoder.

```
CarrotLocket/
├── Locket-CarrotCoder.sgmodule   module cài vào Surge
├── locket/                       script cho Locket
├── youtube/                      script chặn quảng cáo YouTube
├── spotify/                      script chặn quảng cáo Spotify
├── photobooth/                   ảnh khung photobooth riêng (my_*.png + my_*_icon.png)
├── img/                          ảnh phụ
└── compose-server/               máy chủ ghép ảnh photobooth (deploy lên Vercel)
```

## Cài đặt

### 1. Đẩy repo lên GitHub

Repo phải **công khai** (public), tên `CarrotLocket`, nhánh `main`. Surge và máy chủ ghép ảnh tải file qua `raw.githubusercontent.com`, mà link này không đọc được repo riêng tư.

```bash
cd CarrotLocket
git init -b main
git add .
git commit -m "CarrotLocket"
gh repo create carrotcoder04/CarrotLocket --public --source . --push
```

Không có GitHub CLI (`gh`) thì tạo repo trống trên github.com, rồi:

```bash
git remote add origin https://github.com/carrotcoder04/CarrotLocket.git
git push -u origin main
```

Kiểm tra: mở `https://raw.githubusercontent.com/carrotcoder04/CarrotLocket/refs/heads/main/Locket-CarrotCoder.sgmodule`. Thấy nội dung module là được.

### 2. Deploy máy chủ ghép ảnh lên Vercel

1. Đăng nhập vercel.com bằng GitHub → **Add New → Project** → chọn repo `CarrotLocket` → **Import**.
2. **Project Name**: `carrotlocket-compose-server`.
3. **Root Directory**: bấm **Edit**, chọn `compose-server`.
4. **Framework Preset**: `Other`. Không cần lệnh build, không cần biến môi trường.
5. Bấm **Deploy**.

Kiểm tra: mở `https://carrotlocket-compose-server.vercel.app/api/compose`. Thấy `error: missing k` là máy chủ đang chạy.

Nếu Vercel cấp tên miền khác (vì tên đã có người dùng), sửa dòng URL Rewrite có `pb_` trong `Locket-CarrotCoder.sgmodule` cho khớp, rồi đẩy lại lên GitHub.

Chi tiết về máy chủ: xem `compose-server/README.md`.

### 3. Cài module vào Surge (iPhone)

Cần Surge có bản quyền, vì tính năng Script và MITM yêu cầu.

1. **Cài module**: Surge → **Trang chủ → Module → Cài đặt module mới** → dán link:
   ```
   https://raw.githubusercontent.com/carrotcoder04/CarrotLocket/refs/heads/main/Locket-CarrotCoder.sgmodule
   ```
   Bật module vừa cài.
2. **Bật MITM**: Surge → **MITM** → **Tạo chứng chỉ CA mới** → **Cài đặt chứng chỉ**.
   - Cài hồ sơ: **Cài đặt iPhone → Đã tải về hồ sơ → Cài đặt**.
   - Tin cậy chứng chỉ: **Cài đặt → Cài đặt chung → Giới thiệu → Cài đặt tin cậy chứng nhận** → bật chứng chỉ Surge.
   - Bật công tắc MITM trong Surge.
3. Bật **Rewrite** và **Script** trong Surge (thường bật sẵn).
4. Bật Surge (Start).

### 4. Kích hoạt trong app

- **Locket**: tắt hẳn app rồi mở lại. Nếu chưa thấy Gold: **Cài đặt → Khôi phục giao dịch mua**. Nếu khung photobooth chưa hiện, xoá và cài lại Locket để nó tải lại Remote Config.
- **YouTube, Spotify**: tắt hẳn app rồi mở lại.

## Cập nhật

- Sửa script hoặc ảnh, rồi `git push`. Surge tự tải script mới sau một thời gian. Muốn tải ngay: **Module → kéo xuống để làm mới**, hoặc tắt rồi bật lại module.
- Đổi ảnh khung: tăng số `MY_VER` trong `locket/remote-config-features.js`, để app không dùng ảnh cũ trong bộ nhớ đệm.
- Sửa `compose-server/`: Vercel tự deploy lại sau mỗi lần push.

## Thêm khung photobooth

1. Vẽ khung PNG 1080x1080, các ô ảnh để **trong suốt**. Lưu thành `photobooth/my_<tên>.png`, kèm icon 256x256 `photobooth/my_<tên>_icon.png`.
2. Thêm một dòng vào `MY_FRAMES` trong `locket/remote-config-features.js`:
   ```js
   { id: "my_<tên>", vi: "Tên tiếng Việt", en: "English name", c1: "#hex", c2: "#hex" },
   ```
3. Khung có nhiều ô: thêm `my_<tên>: <số ô>,` vào `MULTI` trong `locket/photobooth-custom-frames.js`.
4. `git push`, rồi mở lại Locket.

Máy chủ ghép ảnh tự dò các ô trong suốt, nên không phải khai báo vị trí ô.

## Xử lý lỗi

| Hiện tượng | Kiểm tra |
|---|---|
| Không thấy Gold | MITM đã bật và chứng chỉ đã được tin cậy chưa; `api.revenuecat.com` có trong MITM hostname không; thử Khôi phục giao dịch mua |
| Không thấy khung riêng | Mở link ảnh khung trên raw.githubusercontent.com xem có tải được không; xoá và cài lại Locket |
| Chụp xong báo lỗi hoặc ảnh không ghép | Mở `https://carrotlocket-compose-server.vercel.app/api/compose` xem máy chủ còn chạy không; xem log trong Vercel → project → **Logs** |
| Log Vercel báo `bad host` | Ảnh Locket nằm ở máy chủ khác Firebase Storage: thêm máy chủ đó vào biến `ALLOWED_PHOTO_HOSTS` trên Vercel |
| Log Vercel báo `bad frame` | Sai ID khung, hoặc chưa đẩy `photobooth/<id>.png` lên GitHub |
