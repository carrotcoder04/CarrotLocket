# CarrotLocket

Module Surge: mở khoá Locket Gold, caption riêng, chặn quảng cáo YouTube và Spotify.
Tác giả: CarrotCoder.

```
CarrotLocket/
├── Locket-CarrotCoder.sgmodule   module cài vào Surge
├── locket/                       script cho Locket
├── youtube/                      script chặn quảng cáo YouTube
├── spotify/                      script chặn quảng cáo Spotify
└── img/                          ảnh phụ
```

## Cài đặt

### 1. Đẩy repo lên GitHub

Repo phải **công khai** (public), tên `CarrotLocket`, nhánh `main`. Surge tải script qua `raw.githubusercontent.com`, mà link này không đọc được repo riêng tư.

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

### 2. Cài module vào Surge (iPhone)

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

### 3. Kích hoạt trong app

- **Locket**: tắt hẳn app rồi mở lại. Nếu chưa thấy Gold: **Cài đặt → Khôi phục giao dịch mua**.
- **YouTube, Spotify**: tắt hẳn app rồi mở lại.

## Cập nhật

- Sửa script, rồi `git push`. Surge tự tải script mới sau một thời gian. Muốn tải ngay: **Module → kéo xuống để làm mới**, hoặc tắt rồi bật lại module.

## Xử lý lỗi

| Hiện tượng | Kiểm tra |
|---|---|
| Không thấy Gold | MITM đã bật và chứng chỉ đã được tin cậy chưa; `api.revenuecat.com` có trong MITM hostname không; thử Khôi phục giao dịch mua |
