const express = require("express");
const cors = require("cors");

const books = require("./books");
const categories = require("./categories");
const accounts = require("./accounts");
const carts = require("./carts");
const orders = require("./orders");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "BookHub Backend API is running" });
});

app.use("/books", books);
app.use("/categories", categories);
app.use("/accounts", accounts);
app.use("/carts", carts);
app.use("/orders", orders);

app.listen(3000, () => {
  console.log("BookHub server running at http://localhost:3000");
});
