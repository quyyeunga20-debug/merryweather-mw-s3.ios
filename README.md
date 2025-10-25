# MERRYWEATHER-TIME — CẤU HÌNH CHÍNH THỨC (BẢN CUỐI)

**MerryWeather-Time** — Ứng dụng chấm công mẫu (Node.js + Express + MongoDB).
Đây là project mẫu để bạn đưa lên GitHub và chạy trên Replit.

## Yêu cầu
- Node.js 18+
- MongoDB (Atlas hoặc local)
- Biến môi trường: `MONGO_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `PORT` (tùy chọn)

## Cách chạy (local / Replit)
1. Clone repo:
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
```
2. Tạo file `.env` dựa trên `.env.example`:
```
MONGO_URI=your_mongo_connection_string
ADMIN_EMAIL=quyyeunga20@gmail.com
ADMIN_PASSWORD=09012008quy
PORT=3000
```
3. Cài dependencies:
```bash
npm install
```
4. Chạy:
```bash
npm start
```
Truy cập `http://localhost:3000` hoặc Replit URL.

## Ghi chú cấu hình giao diện
- Logo chính: đặt file ảnh tại `public/images/logo.png`
- Background: đặt file ảnh của bạn `unnamed.jpg` vào `public/images/unnamed.jpg`
- Màu chủ đạo: Đã dùng Black / White / Red theo yêu cầu.
- Tắt được chấm công: tính năng "Admin disable clock" có trong trang Quản trị.

## Triển khai GitHub Pages / Replit
- Replit: tạo Repl Node.js, upload repository, set env vars, nhấn Run.
- GitHub: dùng Actions hoặc Replit cho host; GitHub Pages chỉ cho static — backend Node cần host khác.

