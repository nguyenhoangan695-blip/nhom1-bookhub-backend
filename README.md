# BookHub Backend (Nhóm 1 - CSE702051 Buổi 4)

Backend chung tổ chức theo mô-đun (Node.js + Express.js + MySQL) cho dự án **BookHub**.

## Cấu trúc thư mục
- `bookhub.sql`: File khởi tạo CSDL MySQL `bookhubdb` và dữ liệu mẫu.
- `server.js`: File khởi động server (cổng `3000`) và điều hướng các router.
- `db.example.js`: File mẫu cấu hình kết nối MySQL (copy thành `db.js` trên máy cá nhân).
- `books.js`: Quản lý sách (`GET /books`, `GET /books/:id`, `POST /books`, `PUT /books/:id`, `DELETE /books/:id`).
- `categories.js`: Quản lý danh mục (`GET/POST/PUT/DELETE /categories`).
- `accounts.js`: Đăng ký, đăng nhập và quản lý tài khoản (`/accounts`).
- `carts.js`: Quản lý giỏ hàng (`/carts`).
- `orders.js`: Quản lý đơn hàng (`/orders`).

## Cách chạy trên máy
1. Mở XAMPP -> bật **MySQL**, vào **phpMyAdmin** -> Import/chạy file `bookhub.sql`.
2. Cài thư viện:
   ```bash
   npm install
   ```
3. Sao chép `db.example.js` thành `db.js` và sửa mật khẩu MySQL nếu có.
4. Chạy server:
   ```bash
   node server.js
   ```
5. Kiểm tra trên trình duyệt hoặc Postman:
   - `http://localhost:3000/books`
   - `http://localhost:3000/categories`
