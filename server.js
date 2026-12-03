const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Database
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err.message));

// User model
const User = mongoose.model("User", new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "customer" }
}));

// Product model
const Product = mongoose.model("Product", new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String,
  category: String,
  stock: { type: Number, default: 10 }
}));

// Order model
const Order = mongoose.model("Order", new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  items: Array,
  total: Number,
  address: String,
  status: { type: String, default: "Placed" }
}, { timestamps: true }));

// Authentication
function auth(req, res, next) {
  try {
    const token = req.headers.authorization.split(" ")[1];
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Please login first" });
  }
}

// Admin protection
function admin(req, res, next) {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Admin access required" });
  next();
}

// Register
app.post("/register", async (req, res) => {
  try {
    const password = await bcrypt.hash(req.body.password, 10);
    await User.create({
      name: req.body.name,
      email: req.body.email,
      password
    });
    res.json({ message: "Registration successful" });
  } catch {
    res.status(400).json({ message: "Email already registered" });
  }
});

// Login
app.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !await bcrypt.compare(req.body.password, user.password))
    return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({
    id: user._id,
    role: user.role
  }, process.env.JWT_SECRET);

  res.json({ token, name: user.name, role: user.role });
});

// Get products
app.get("/products", async (req, res) => {
  res.json(await Product.find());
});

// Add product (admin)
app.post("/products", auth, admin, async (req, res) => {
  res.json(await Product.create(req.body));
});

// Update product (admin)
app.put("/products/:id", auth, admin, async (req, res) => {
  res.json(await Product.findByIdAndUpdate(
    req.params.id, req.body, { new: true }
  ));
});

// Delete product (admin)
app.delete("/products/:id", auth, admin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

// Place order
app.post("/orders", auth, async (req, res) => {
  const items = req.body.items || [];
  let total = 0;

  for (const item of items) {
    const product = await Product.findById(item.productId);
    if (!product || product.stock < item.quantity)
      return res.status(400).json({ message: "Product unavailable" });

    total += product.price * item.quantity;
  }

  for (const item of items) {
    await Product.findByIdAndUpdate(item.productId, {
      $inc: { stock: -item.quantity }
    });
  }

  const order = await Order.create({
    userId: req.user.id,
    items,
    total,
    address: req.body.address
  });

  res.json(order);
});

// Customer order history
app.get("/orders", auth, async (req, res) => {
  res.json(await Order.find({ userId: req.user.id }));
});

// Admin: view all orders
app.get("/admin/orders", auth, admin, async (req, res) => {
  res.json(await Order.find());
});

// Admin: update order status
app.put("/admin/orders/:id", auth, admin, async (req, res) => {
  res.json(await Order.findByIdAndUpdate(
    req.params.id, { status: req.body.status }, { new: true }
  ));
});

// Start server
app.listen(5004, () => console.log("E-commerce server running on port 5004"));