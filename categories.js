const express = require("express");
const router = express.Router();
const db = require("./db");

// Lấy danh sách danh mục
router.get("/", (req, res) => {
  db.query("SELECT * FROM categories ORDER BY category_id ASC", (err, data) => {
    if (err) return res.status(500).json({ error: "Lỗi truy vấn danh mục" });
    res.json(data);
  });
});

// Thêm danh mục mới
router.post("/", (req, res) => {
  const { category_name, description } = req.body;
  db.query(
    "INSERT INTO categories (category_name, description) VALUES (?, ?)",
    [category_name, description || null],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Không thể thêm danh mục" });
      res.status(201).json({ message: "Thêm danh mục thành công", category_id: result.insertId });
    }
  );
});

// Cập nhật danh mục
router.put("/:id", (req, res) => {
  const { category_name, description } = req.body;
  db.query(
    "UPDATE categories SET category_name = ?, description = ? WHERE category_id = ?",
    [category_name, description || null, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Không thể cập nhật danh mục" });
      if (result.affectedRows === 0) return res.status(404).json({ error: "Không tìm thấy danh mục" });
      res.json({ message: "Cập nhật danh mục thành công" });
    }
  );
});

// Xóa danh mục
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM categories WHERE category_id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: "Không thể xóa danh mục đang có sách" });
    if (result.affectedRows === 0) return res.status(404).json({ error: "Không tìm thấy danh mục" });
    res.json({ message: "Xóa danh mục thành công" });
  });
});

module.exports = router;
