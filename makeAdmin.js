require("dotenv").config();
const mongoose = require("mongoose");

const User = mongoose.model("User", new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, default: "customer" }
}));

async function makeAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const result = await User.findOneAndUpdate(
      { email: "YOUR_REGISTERED_EMAIL" },
      { role: "admin" },
      { new: true }
    );

    console.log(result ? "Admin account created!" : "User not found!");
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

makeAdmin();