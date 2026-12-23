const express = require("express");
const router = express.Router();
const db = require("./db");

// Xem giỏ hàng theo user_id
router.get("/:userId", (req, res) => {
  const sql = `
    SELECT ci.cart_item_id, ci.quantity, b.book_id, b.title, b.author, b.price, b.image_url, b.book_type, b.stock
    FROM carts c
    JOIN cart_items ci ON c.cart_id = ci.cart_id
    JOIN books b ON ci.book_id = b.book_id
    WHERE c.user_id = ?
  `;
  db.query(sql, [req.params.userId], (err, data) => {
    if (err) return res.status(500).json({ error: "Lỗi truy vấn giỏ hàng" });
    res.json(data);
  });
});

// Thêm sách vào giỏ hàng
router.post("/add", (req, res) => {
  const { user_id, book_id, quantity } = req.body;
  const qty = Number(quantity) || 1;

  db.query("SELECT cart_id FROM carts WHERE user_id = ?", [user_id], (err, carts) => {
    if (err) return res.status(500).json({ error: "Lỗi kiểm tra giỏ hàng" });

    const insertItem = (cartId) => {
      const sql = `
        INSERT INTO cart_items (cart_id, book_id, quantity)
        VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)
      `;
      db.query(sql, [cartId, book_id, qty], (itemErr) => {
        if (itemErr) return res.status(500).json({ error: "Không thể thêm vào giỏ hàng" });
        res.status(201).json({ message: "Đã thêm vào giỏ hàng" });
      });
    };

    if (carts.length > 0) {
      insertItem(carts[0].cart_id);
    } else {
      db.query("INSERT INTO carts (user_id) VALUES (?)", [user_id], (createErr, result) => {
        if (createErr) return res.status(500).json({ error: "Không thể tạo giỏ hàng" });
        insertItem(result.insertId);
      });
    }
  });
});

// Cập nhật số lượng sản phẩm trong giỏ
router.put("/update", (req, res) => {
  const { cart_item_id, quantity } = req.body;
  db.query(
    "UPDATE cart_items SET quantity = ? WHERE cart_item_id = ?",
    [quantity, cart_item_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Không thể cập nhật số lượng" });
      if (result.affectedRows === 0) return res.status(404).json({ error: "Không tìm thấy dòng giỏ hàng" });
      res.json({ message: "Cập nhật giỏ hàng thành công" });
    }
  );
});

// Xóa sản phẩm khỏi giỏ
router.delete("/remove/:cartItemId", (req, res) => {
  db.query("DELETE FROM cart_items WHERE cart_item_id = ?", [req.params.cartItemId], (err, result) => {
    if (err) return res.status(500).json({ error: "Không thể xóa khỏi giỏ hàng" });
    if (result.affectedRows === 0) return res.status(404).json({ error: "Không tìm thấy dòng giỏ hàng" });
    res.json({ message: "Đã xóa khỏi giỏ hàng" });
  });
});

module.exports = router;
