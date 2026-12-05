
const { Workout } = require("../models");

// Kullanıcının antrenmanlarını listele
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.findAll({
      where: {
        userId: req.user.id,
      },
      order: [["workoutDate", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      count: workouts.length,
      workouts,
    });
  } catch (error) {
    console.error("Antrenman listeleme hatası:", error);

    return res.status(500).json({
      success: false,
      message: "Antrenmanlar alınırken bir hata oluştu.",
    });
  }
};

// Yeni antrenman oluştur
const createWorkout = async (req, res) => {
  try {
    const { title, workoutDate, notes } = req.body;

    const workout = await Workout.create({
      title,
      workoutDate,
      notes,
      userId: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Antrenman başarıyla oluşturuldu.",
      workout,
    });
  } catch (error) {
    console.error("Antrenman oluşturma hatası:", error);

    return res.status(500).json({
      success: false,
      message: "Antrenman oluşturulurken bir hata oluştu.",
    });
  }
};

module.exports = {
  getWorkouts,
  createWorkout,
};
