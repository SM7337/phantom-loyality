const { requireAuth } = require("../middleware/auth.js");

const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController.js");

router.get("/me", requireAuth, authController.getMe);

router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/logout", authController.logout);

module.exports = router;
