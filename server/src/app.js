
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/authRoutes");
const workoutRoutes = require("./routes/workoutRoutes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SETRA API başarıyla çalışıyor.",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/workouts", workoutRoutes);

module.exports = app;
