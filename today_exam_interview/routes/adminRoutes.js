const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

const router = express.Router();

// Register Admin
router.post("/register", async (req, res) => {
  const { username, email, password, confirm_password, status } = req.body;

  if (password !== confirm_password)
    return res.send("Passwords do not match");

  const existing = await Admin.findOne({ email });
  if (existing) return res.send("Email already registered");

  const hashed = await bcrypt.hash(password, 10);

  const admin = new Admin({
    username,
    email,
    password: hashed,
    status,
    created_date: new Date().toISOString(),
    updated_date: new Date().toISOString(),
  });

  await admin.save();
  res.redirect("/login");
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });
  if (!admin) return res.send("Invalid Email");

  const match = await bcrypt.compare(password, admin.password);
  if (!match) return res.send("Invalid Password");

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  req.session.token = token;
  res.redirect("/dashboard");
});

module.exports = router;