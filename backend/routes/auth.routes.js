const express = require("express");
const router = express.Router();
const asyncHandler = require("../middleware/asyncHandler");
const { authenticateToken } = require("../utilities");
const {
  createAccount,
  login,
  getUser,
} = require("../controllers/auth.controller");

router.post("/create-account", asyncHandler(createAccount));
router.post("/login", asyncHandler(login));
router.get("/get-user", authenticateToken, asyncHandler(getUser));

module.exports = router;
