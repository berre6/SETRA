const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Exercise = sequelize.define("Exercise", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  muscleGroup: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  equipment: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  sourceUrl: {
    type: DataTypes.STRING(500),
    allowNull: true,
  },
});

module.exports = Exercise;