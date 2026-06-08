const { Router } = require("express");
const User = require("../models/user");

const router = Router();

// Sign-in endpoint
router.post("/signin", async (req, res) => {
  const { email, password } = req.body;
  try {
    const token = await User.matchPasswordAndGenerateToken(email, password);
    const user = await User.findOne({ email }).select("-password");
    return res.cookie("token", token).json({ token, user });
  } catch (error) {
    return res.status(400).json({ error: "Incorrect Email or Password" });
  }
});

// Sign-up endpoint
router.post("/signup", async (req, res) => {
  const { fullName, email, password } = req.body;
  try {
    const user = await User.create({ fullName, email, password });
    const cleanUser = user.toObject();
    delete cleanUser.password;
    return res.status(201).json({ success: true, user: cleanUser });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

// Logout endpoint
router.get("/logout", (req, res) => {
  return res.clearCookie("token").json({ success: true });
});

module.exports = router;