// backend/server.js
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ---- Mock database ----
let products = [
  { id: 1, name: "Laptop", price: 899, desc: "Thin & light 14-inch laptop", img: "laptop" },
  { id: 2, name: "Headphones", price: 199, desc: "Wireless over-ear headphones", img: "headphones" },
  { id: 3, name: "Keyboard", price: 79, desc: "Mechanical keyboard (Blue switches)", img: "keyboard" },
  { id: 4, name: "Mouse", price: 49, desc: "Ergonomic wireless mouse", img: "mouse" }
];

let cart = [];

// ---- Products ----
app.get("/api/products", (req, res) => {
  res.json(products);
});

// ---- Cart ----
app.get("/api/cart", (req, res) => {
  res.json(cart);
});

app.post("/api/cart", (req, res) => {
  const item = req.body; // {id, name, price}
  cart.push(item);
  res.json({ message: "Product added to cart", cart });
});

app.delete("/api/cart/:id", (req, res) => {
  const id = Number(req.params.id);
  cart = cart.filter(i => i.id !== id);
  res.json({ message: "Product removed from cart", cart });
});

// ---- Checkout ----
app.post("/api/checkout", (req, res) => {
  const { cart: currentCart, total } = req.body;
  const orderId = Math.floor(Math.random() * 900000 + 100000);
  // Reset cart to simulate checkout
  cart = [];
  res.json({ message: "Order placed successfully", orderId, total, items: currentCart });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
