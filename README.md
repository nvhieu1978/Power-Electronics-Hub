# Power Electronics Hub

Website tổng hợp tài liệu kỹ thuật, bảng tra cứu tương tác và công cụ tính toán mạch Điện tử Công suất, xây dựng trên nền tảng **VitePress**.

## 1. Khởi chạy website (Local)

```bash
# Cài đặt thư viện (chỉ cần chạy lần đầu)
npm install

# Chạy chế độ phát triển (tự động quét file HTML mới)
npm run docs:dev

# Build bản tĩnh để deploy (GitHub Pages, Vercel, Netlify...)
npm run docs:build
```

## 2. Cách thêm tài liệu HTML mới

1. Chép file `.html` mới vào thư mục chuyên đề tương ứng trong `docs/public/topics/`:
   - `01-linear-power/`: Nguồn tuyến tính & AC/DC
   - `02-smps-buck/`: Nguồn xung & Chuyển mạch (SMPS)
   - `03-power-semi/`: Bán dẫn & Linh kiện công suất
   - `04-calc-tools/`: Công cụ tính toán & Tra cứu
2. Chạy `npm run sync` (hoặc chạy thẳng `npm run docs:dev` / `npm run docs:build`). Hệ thống sẽ tự động trích xuất tiêu đề, mô tả, mục lục tìm kiếm và cập nhật menu.

> **Mẹo:** Bạn có thể tạo thêm thư mục chuyên đề mới (ví dụ `05-motor-drive/`) trong `docs/public/topics/`, và tùy chọn đặt file `topic.json` bên trong để tùy biến tên hiển thị, icon và mô tả chuyên đề.
