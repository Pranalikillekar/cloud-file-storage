const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

// Minimal single-admin login so the demo has "basic access permissions"
// without standing up a full user database. Credentials come from .env.
// For a real multi-user app, replace this with AWS Cognito or your own
// user table + password hashing (bcrypt).
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === process.env.ADMIN_USER &&
    password === process.env.ADMIN_PASS
  ) {
    const token = jwt.sign({ username }, process.env.JWT_SECRET, {
      expiresIn: "2h",
    });
    return res.json({ token, expiresIn: "2h" });
  }

  return res.status(401).json({ error: "Invalid username or password" });
});

module.exports = router;
