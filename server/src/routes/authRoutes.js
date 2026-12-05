
const express = require("express");
const { body } = require("express-validator");

const {
  register,
  login,
  getProfile,
} = require("../controllers/authController");

const validateRequest = require("../middleware/validationMiddleware");
const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/register",
  [
    body("fullName")
      .trim()
      .notEmpty()
      .withMessage("Ad soyad zorunludur.")
      .isLength({ max: 100 })
      .withMessage("Ad soyad en fazla 100 karakter olabilir."),

    body("email")
      .trim()
      .isEmail()
      .withMessage("Geçerli bir e-posta adresi giriniz.")
      .normalizeEmail(),

    body("password")
      .isLength({ min: 8 })
      .withMessage("Şifre en az 8 karakter olmalıdır."),
  ],
  validateRequest,
  register
);

router.post(
  "/login",
  [
    body("email")
      .trim()
      .isEmail()
      .withMessage("Geçerli bir e-posta adresi giriniz.")
      .normalizeEmail(),

    body("password")
      .notEmpty()
      .withMessage("Şifre zorunludur."),
  ],
  validateRequest,
  login
);

router.get("/me", authenticateToken, getProfile);

module.exports = router;
