const express = require("express");
const router = express.Router();
const db = require("./db");

// Lấy danh sách khách hàng / tài khoản (Admin)
router.get("/", (req, res) => {
  db.query(
    "SELECT user_id, full_name, email, phone, address, role, created_at FROM users ORDER BY user_id DESC",
    (err, data) => {
      if (err) return res.status(500).json({ error: "Lỗi truy vấn tài khoản" });
      res.json(data);
    }
  );
});

// Đăng ký tài khoản mới
router.post("/register", (req, res) => {
  const { full_name, email, password, phone, address } = req.body;
  db.query(
    "INSERT INTO users (full_name, email, password_hash, phone, address, role) VALUES (?, ?, ?, ?, ?, 'Member')",
    [full_name, email, password, phone || null, address || null],
    (err, result) => {
      if (err) return res.status(400).json({ error: "Email đã tồn tại hoặc dữ liệu không hợp lệ" });
      res.status(201).json({ message: "Đăng ký thành công", user_id: result.insertId });
    }
  );
});

// Đăng nhập
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.query(
    "SELECT user_id, full_name, email, role, phone, address FROM users WHERE email = ? AND password_hash = ?",
    [email, password],
    (err, data) => {
      if (err) return res.status(500).json({ error: "Lỗi đăng nhập" });
      if (data.length === 0) return res.status(401).json({ error: "Sai email hoặc mật khẩu" });
      res.json({ message: "Đăng nhập thành công", user: data[0] });
    }
  );
});

module.exports = router;
