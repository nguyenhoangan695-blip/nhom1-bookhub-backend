const express = require("express");
const router = express.Router();
const db = require("./db");

// Lấy danh sách sách (hỗ trợ tìm kiếm theo keyword & categoryId)
router.get("/", (req, res) => {
  const { keyword, categoryId } = req.query;
  let sql = `
    SELECT b.*, c.category_name
    FROM books b
    JOIN categories c ON b.category_id = c.category_id
    WHERE 1=1
  `;
  const params = [];

  if (keyword) {
    sql += " AND (b.title LIKE ? OR b.author LIKE ?)";
    params.push(`%${keyword}%`, `%${keyword}%`);
  }
  if (categoryId) {
    sql += " AND b.category_id = ?";
    params.push(categoryId);
  }

  sql += " ORDER BY b.book_id DESC";

  db.query(sql, params, (err, data) => {
    if (err) return res.status(500).json({ error: "Lỗi truy vấn danh sách sách" });
    res.json(data);
  });
});

// Xem chi tiết 1 cuốn sách
router.get("/:id", (req, res) => {
  const sql = `
    SELECT b.*, c.category_name
    FROM books b
    JOIN categories c ON b.category_id = c.category_id
    WHERE b.book_id = ?
  `;
  db.query(sql, [req.params.id], (err, data) => {
    if (err) return res.status(500).json({ error: "Lỗi truy vấn chi tiết sách" });
    if (data.length === 0) return res.status(404).json({ error: "Không tìm thấy sách" });
    res.json(data[0]);
  });
});

// Thêm sách mới (Admin)
router.post("/", (req, res) => {
  const { title, author, description, price, stock, image_url, category_id, book_type } = req.body;
  const sql = `
    INSERT INTO books (title, author, description, price, stock, image_url, category_id, book_type)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [title, author, description || null, price, stock ?? 0, image_url || null, category_id, book_type || "Physical"],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Không thể thêm sách", detail: err.message });
      res.status(201).json({ message: "Thêm sách thành công", book_id: result.insertId });
    }
  );
});

// Cập nhật sách (Admin)
router.put("/:id", (req, res) => {
  const { title, author, description, price, stock, image_url, category_id, book_type } = req.body;
  const sql = `
    UPDATE books
    SET title = ?, author = ?, description = ?, price = ?, stock = ?, image_url = ?, category_id = ?, book_type = ?
    WHERE book_id = ?
  `;
  db.query(
    sql,
    [title, author, description || null, price, stock ?? 0, image_url || null, category_id, book_type || "Physical", req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Không thể cập nhật sách" });
      if (result.affectedRows === 0) return res.status(404).json({ error: "Không tìm thấy sách" });
      res.json({ message: "Cập nhật sách thành công" });
    }
  );
});

// Xóa sách (Admin)
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM books WHERE book_id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: "Không thể xóa sách (có thể đang nằm trong đơn hàng)" });
    if (result.affectedRows === 0) return res.status(404).json({ error: "Không tìm thấy sách" });
    res.json({ message: "Xóa sách thành công" });
  });
});

module.exports = router;
