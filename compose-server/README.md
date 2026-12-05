# Máy chủ ghép ảnh photobooth (CarrotCoder)

API nhỏ chạy trên Vercel, ghép ảnh chụp từ Locket vào khung photobooth.

```
GET /api/compose?k=<base64url của {"u": ["link ảnh", ...], "f": "id_khung"}>
→ ảnh JPEG đã ghép
```

## Cách hoạt động

1. Tải khung `<id_khung>.png`. Thứ tự thử: thư mục `photobooth/` trong repo `carrotcoder04/CarrotLocket`, rồi `camt39/LocketGold/images`.
2. Tự dò các ô trong suốt của khung, sắp từ trên xuống, trái sang phải.
3. Đặt từng ảnh vào ô tương ứng (cắt vừa ô, ưu tiên giữ phần nổi bật), rồi phủ khung lên trên.
   Nếu số ảnh ít hơn số ô, ảnh được dùng lặp lại.

Vì máy chủ tự dò ô, bạn chỉ cần thả ảnh khung mới vào `photobooth/`, không phải khai báo vị trí ô.

## Yêu cầu với ảnh khung

- PNG có kênh alpha. Mỗi ô ảnh là một vùng **trong suốt** liền nhau, chiếm ít nhất 2% diện tích khung.
- Phần trong suốt chạm mép ảnh (góc bo tròn, nền ngoài) bị bỏ qua, trừ khi khung chỉ có đúng vùng đó (khung viền phủ cả ảnh).
- Kích thước khuyên dùng 1080x1080, kèm icon `<id>_icon.png` 256x256.
- ID khung tự làm phải bắt đầu bằng `my_` để module chuyển hướng ảnh đúng.

## Deploy lên Vercel

1. Đẩy repo `CarrotLocket` lên GitHub.
2. Vào vercel.com → **Add New → Project** → chọn repo `CarrotLocket`.
3. Ở **Root Directory** chọn `compose-server`. Framework Preset: **Other**. Bấm **Deploy**.
4. Đặt tên project là `carrotlocket-compose-server` để có tên miền `carrotlocket-compose-server.vercel.app`.
   Nếu tên miền của bạn khác, sửa dòng URL Rewrite `pb_` trong `Locket-CarrotCoder.sgmodule` cho khớp.

## Biến môi trường (không bắt buộc)

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `FRAME_BASES` | repo CarrotCoder `photobooth`, rồi repo camt39 `images` | Danh sách thư mục chứa khung, cách nhau bằng dấu phẩy |
| `ALLOWED_PHOTO_HOSTS` | `firebasestorage.googleapis.com,storage.googleapis.com,*.locketcamera.com,*.locket.camera` | Chỉ tải ảnh từ các máy chủ này, để người lạ không dùng API tải link tuỳ ý |

## Lỗi trả về

| Lỗi | Nghĩa |
|---|---|
| `error: missing k` / `bad k` | Thiếu tham số `k` hoặc không giải mã được |
| `error: bad frame` | ID khung sai, không tìm thấy file khung, hoặc khung không có ô trong suốt |
| `error: bad host` | Link ảnh không phải https hoặc không nằm trong `ALLOWED_PHOTO_HOSTS` |
| `error: photo download failed` | Không tải được ảnh (link hết hạn, quá 15 MB, quá 15 giây) |
