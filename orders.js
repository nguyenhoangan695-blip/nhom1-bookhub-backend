const express = require("express");
const router = express.Router();
const db = require("./db");

// Lấy toàn bộ đơn hàng (Admin)
router.get("/", (req, res) => {
  const sql = `
    SELECT o.*, u.full_name, u.email
    FROM orders o
    JOIN users u ON o.user_id = u.user_id
    ORDER BY o.order_date DESC
  `;
  db.query(sql, (err, data) => {
    if (err) return res.status(500).json({ error: "Lỗi truy vấn đơn hàng" });
    res.json(data);
  });
});

// Lấy lịch sử đơn hàng theo user_id
router.get("/user/:userId", (req, res) => {
  db.query(
    "SELECT * FROM orders WHERE user_id = ? ORDER BY order_date DESC",
    [req.params.userId],
    (err, data) => {
      if (err) return res.status(500).json({ error: "Lỗi truy vấn lịch sử đơn hàng" });
      res.json(data);
    }
  );
});

// Cập nhật trạng thái đơn hàng (Admin)
router.put("/:id/status", (req, res) => {
  const { status } = req.body;
  db.query(
    "UPDATE orders SET status = ? WHERE order_id = ?",
    [status, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Không thể cập nhật trạng thái đơn hàng" });
      if (result.affectedRows === 0) return res.status(404).json({ error: "Không tìm thấy đơn hàng" });
      res.json({ message: "Cập nhật trạng thái thành công" });
    }
  );
});

module.exports = router;
