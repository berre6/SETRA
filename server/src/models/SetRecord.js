const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const SetRecord = sequelize.define("SetRecord", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  setNumber: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  repetitions: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  weight: {
    type: DataTypes.DECIMAL(7, 2),
    allowNull: true,
  },
  durationSeconds: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  distanceKm: {
    type: DataTypes.DECIMAL(7, 2),
    allowNull: true,
  },
});

module.exports = SetRecord;