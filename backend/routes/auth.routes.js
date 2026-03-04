const express = require("express");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { role, name, email, password } = req.body;

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      role,
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json(user);

  } catch (err) {
    res.status(400).json({ error: "User already exists" });
  }
});
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  // Create token
  const token = jwt.sign(
    { id: user._id, role: user.role },
    "supersecretkey",   // later move to .env
    { expiresIn: "1h" }
  );

  res.json({ token, role: user.role, name: user.name });
});

module.exports = router;
