const User = require("./User");
const Workout = require("./Workout");
const Exercise = require("./Exercise");
const SetRecord = require("./SetRecord");

// Kullanıcı - Antrenman ilişkisi
User.hasMany(Workout, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});

Workout.belongsTo(User, {
  foreignKey: "userId",
});

// Antrenman - Set ilişkisi
Workout.hasMany(SetRecord, {
  foreignKey: "workoutId",
  onDelete: "CASCADE",
});

SetRecord.belongsTo(Workout, {
  foreignKey: "workoutId",
});

// Egzersiz - Set ilişkisi
Exercise.hasMany(SetRecord, {
  foreignKey: "exerciseId",
});

SetRecord.belongsTo(Exercise, {
  foreignKey: "exerciseId",
});

module.exports = {
  User,
  Workout,
  Exercise,
  SetRecord,
};