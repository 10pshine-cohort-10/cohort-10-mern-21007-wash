const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const signToken = (user) =>
  jwt.sign(
    { _id: user._id, email: user.email },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "1d",
    },
  );

const createAccount = async (req, res) => {
  const { fullName, email, password } = req.body;

  if (!fullName) {
    return res
      .status(400)
      .json({ error: true, message: "Full name is required" });
  }
  if (!email) {
    return res.status(400).json({ error: true, message: "Email is required" });
  }
  if (!password) {
    return res
      .status(400)
      .json({ error: true, message: "Password is required" });
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    req.log.warn({ email }, "Signup attempted with existing email");
    return res
      .status(400)
      .json({ error: true, message: "User already exists" });
  }

  const user = new User({ fullName, email, password });
  await user.save();

  const accessToken = signToken(user);
  req.log.info({ userId: user._id }, "Account created");

  return res.json({
    error: false,
    user: user.toSafeObject(),
    accessToken,
    message: "Account created successfully",
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email) {
    return res.status(400).json({ error: true, message: "Email is required" });
  }
  if (!password) {
    return res
      .status(400)
      .json({ error: true, message: "Password is required" });
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    req.log.warn({ email }, "Login attempt for non-existent user");
    return res
      .status(400)
      .json({ error: true, message: "Invalid credentials" });
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    req.log.warn({ email }, "Login failed: wrong password");
    return res
      .status(400)
      .json({ error: true, message: "Invalid credentials" });
  }

  const accessToken = signToken(user);
  req.log.info({ userId: user._id }, "Login successful");

  return res.json({
    error: false,
    user: user.toSafeObject(),
    accessToken,
    message: "Login successful",
  });
};

const getUser = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    return res.status(404).json({ error: true, message: "User not found" });
  }

  return res.json({
    error: false,
    user: user.toSafeObject(),
    message: "User fetched",
  });
};

module.exports = { createAccount, login, getUser };
