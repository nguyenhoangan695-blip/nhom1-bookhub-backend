

CREATE DATABASE IF NOT EXISTS bookhubdb
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE bookhubdb;

-- 1. Bảng người dùng (Users / Accounts)
CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NULL,
  address VARCHAR(255) NULL,
  role ENUM('Member', 'Admin') NOT NULL DEFAULT 'Member',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Bảng danh mục sách (Categories)
CREATE TABLE IF NOT EXISTS categories (
  category_id INT AUTO_INCREMENT PRIMARY KEY,
  category_name VARCHAR(100) NOT NULL,
  description VARCHAR(500) NULL
) ENGINE=InnoDB;

-- 3. Bảng sách (Books)
CREATE TABLE IF NOT EXISTS books (
  book_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  author VARCHAR(150) NOT NULL,
  description TEXT NULL,
  price DECIMAL(18, 2) NOT NULL CHECK (price >= 0),
  stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
  image_url VARCHAR(500) NULL,
  category_id INT NOT NULL,
  book_type ENUM('Physical', 'Ebook') NOT NULL DEFAULT 'Physical',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_books_category
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 4. Bảng giỏ hàng (Carts)
CREATE TABLE IF NOT EXISTS carts (
  cart_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_carts_user
    FOREIGN KEY (user_id) REFERENCES users(user_id)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Bảng chi tiết giỏ hàng (CartItems)
CREATE TABLE IF NOT EXISTS cart_items (
  cart_item_id INT AUTO_INCREMENT PRIMARY KEY,
  cart_id INT NOT NULL,
  book_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
  CONSTRAINT uq_cart_book UNIQUE (cart_id, book_id),
  CONSTRAINT fk_cart_items_cart
    FOREIGN KEY (cart_id) REFERENCES carts(cart_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_cart_items_book
    FOREIGN KEY (book_id) REFERENCES books(book_id)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Bảng đơn hàng (Orders)
CREATE TABLE IF NOT EXISTS orders (
  order_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  order_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  total_amount DECIMAL(18, 2) NOT NULL CHECK (total_amount >= 0),
  status ENUM('Chờ xác nhận', 'Đang giao', 'Hoàn thành', 'Đã hủy') NOT NULL DEFAULT 'Chờ xác nhận',
  shipping_address VARCHAR(255) NOT NULL,
  CONSTRAINT fk_orders_user
    FOREIGN KEY (user_id) REFERENCES users(user_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 7. Bảng chi tiết đơn hàng (OrderItems)
CREATE TABLE IF NOT EXISTS order_items (
  order_item_id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  book_id INT NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(18, 2) NOT NULL CHECK (unit_price >= 0),
  CONSTRAINT fk_order_items_order
    FOREIGN KEY (order_id) REFERENCES orders(order_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_order_items_book
    FOREIGN KEY (book_id) REFERENCES books(book_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ============================================================================
-- Dữ liệu mẫu ban đầu (Seed Data)
-- ============================================================================

INSERT INTO users (user_id, full_name, email, password_hash, phone, address, role) VALUES
  (1, 'BookHub Admin', 'admin@bookhub.vn', '123456', NULL, NULL, 'Admin'),
  (2, 'Nguyễn Văn A', 'nva@gmail.com', '123456', NULL, 'Hà Nội, Hà Đông', 'Member');

INSERT INTO categories (category_id, category_name, description) VALUES
  (1, 'Tiểu Thuyết', 'Những cuốn truyện và tiểu thuyết văn học'),
  (2, 'Kinh Tế', 'Những cuốn sách về kinh doanh, tài chính và kinh tế');

INSERT INTO books (book_id, title, author, description, price, stock, image_url, category_id, book_type) VALUES
  (1, 'Thép Đã Tôi Thế Đấy', 'Nikolai Alekseyevich Ostrovsky', 'Tác phẩm kể về cuộc đời kiên cường của Pavel Korchagin.', 1000000.00, 0, 'https://cdn.thichdocsach.net/2026/04/05102043/review-thep-da-toi-the-day-body-2.jpg', 1, 'Ebook'),
  (2, 'Kinh Tế Học', 'Paul A. Samuelson & William D. Nordhaus', 'Giáo trình nhập môn kinh tế học.', 799000.00, 9, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwKpXBQVdhJgj_uZXwOZYOIYNp9mcl9w_BWSpdAJT0Yg2kFO_4ozk6aIU&s=10', 2, 'Physical');

INSERT INTO carts (cart_id, user_id) VALUES (1, 2);

INSERT INTO orders (order_id, user_id, total_amount, status, shipping_address) VALUES
  (1, 2, 799000.00, 'Chờ xác nhận', 'Hà Nội, Hà Đông');

INSERT INTO order_items (order_item_id, order_id, book_id, quantity, unit_price) VALUES
  (1, 1, 2, 1, 799000.00);
