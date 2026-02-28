const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  username: String,
  email: { type: String, unique: true },
  password: String,
  status: Boolean,
  created_date: String,
  updated_date: String,
});

module.exports = mongoose.model("Admin", adminSchema);