
require("dotenv").config();
const mongoose = require("mongoose");

const Product = mongoose.model("Product", new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String,
  category: String,
  stock: { type: Number, default: 10 }
}));

const products = [
  {
    name: "Premium Wireless Headphones",
    description: "Immersive sound and comfortable listening.",
    price: 2499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    category: "Electronics", stock: 15
  },
  {
    name: "Smart Fitness Watch",
    description: "Track your activity and stay connected.",
    price: 3299,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    category: "Electronics", stock: 12
  },
  {
    name: "Classic Sneakers",
    description: "Everyday comfort with modern styling.",
    price: 1899,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    category: "Fashion", stock: 20
  },
  {
    name: "Minimalist Backpack",
    description: "A versatile bag for work and travel.",
    price: 1499,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
    category: "Fashion", stock: 18
  },
  {
    name: "Modern Desk Lamp",
    description: "Elegant lighting for your workspace.",
    price: 999,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
    category: "Home", stock: 10
  },
  {
    name: "Premium Coffee Maker",
    description: "Make your favourite coffee at home.",
    price: 2799,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700",
    category: "Home", stock: 8
  },
  {
    name: "Classic Sunglasses",
    description: "A timeless accessory for sunny days.",
    price: 1299,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
    category: "Fashion", stock: 14
  },
  {
    name: "Leather Handbag",
    description: "A versatile everyday style essential.",
    price: 2199,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    category: "Fashion", stock: 9
  },
  {
    name: "Wireless Speaker",
    description: "Bring your favourite music everywhere.",
    price: 1799,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700",
    category: "Electronics", stock: 11
  },
  {
    name: "Ceramic Vase",
    description: "A beautiful accent for your living space.",
    price: 899,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=700",
    category: "Home", stock: 16
  },
  {
    name: "Premium Camera",
    description: "Capture life's moments with clarity.",
    price: 8999,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",
    category: "Electronics", stock: 5
  },
  {
    name: "Luxury Wristwatch",
    description: "A refined timepiece for every occasion.",
    price: 4599,
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700",
    category: "Accessories", stock: 7
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("12 ShopEase products added successfully!");
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();