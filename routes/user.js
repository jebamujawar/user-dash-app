const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const auth = require("../middleware/auth");

// Get all users
router.get("/", auth, async (req, res) => {
  let query = {};
  if (req.query.search) query.name = { $regex: req.query.search, $options: "i" };
  const users = await User.find(query).select("-password");
  res.json(users);
});

// Create user
router.post("/", auth, async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: "All fields required" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ name, email, password: hashedPassword });
  await user.save();
  res.json(user);
});

// Update user
router.put("/:id", auth, async (req, res) => {
  const { name, email } = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, { name, email }, { new: true }).select("-password");
  res.json(user);
});

// Delete user
router.delete("/:id", auth, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

module.exports = router;
