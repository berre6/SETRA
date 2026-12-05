
const express = require("express");
const { body } = require("express-validator");

const {
  getWorkouts,
  createWorkout,
} = require("../controllers/workoutController");

const authenticateToken = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validationMiddleware");

const router = express.Router();

// Bütün antrenman rotaları giriş gerektirir.
router.use(authenticateToken);

// Antrenmanları listele
router.get("/", getWorkouts);

// Yeni antrenman oluştur
router.post(
  "/",
  [
    body("title")
      .trim()
      .notEmpty()
      .withMessage("Antrenman başlığı zorunludur.")
      .isLength({ max: 150 })
      .withMessage("Başlık en fazla 150 karakter olabilir."),

    body("workoutDate")
      .isISO8601({ strict: true })
      .withMessage("Geçerli bir antrenman tarihi giriniz.")
      .custom((value) => {
        const date = new Date(value);
        return !Number.isNaN(date.getTime()) &&
          date.toISOString().slice(0, 10) === value;
      })
      .withMessage("Geçerli bir takvim tarihi giriniz."),

    body("notes")
      .optional({ values: "null" })
      .isString()
      .withMessage("Not alanı metin olmalıdır."),
  ],
  validateRequest,
  createWorkout
);

module.exports = router;
