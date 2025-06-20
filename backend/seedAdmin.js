// backend/seedAdmin.js

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

// Load environment variables from .env
dotenv.config();

// Load User model
const User = require("./models/User");

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });

// Insert Admin User
const seedAdmin = async () => {
  const email = "colinjimmy2004@gmail.com";
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    console.log("Admin already exists.");
    mongoose.disconnect();
    return;
  }

  const hashedPassword = await bcrypt.hash("admin123", 10); // default password
  const adminUser = new User({
    name: "Colin Jimmy",
    username: "colinjimmy",
    email,
    password: hashedPassword,
    user_level: "admin"
  });

  await adminUser.save();
  console.log("Admin user created successfully.");
  mongoose.disconnect();
};

seedAdmin();
