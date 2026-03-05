const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const TestCard = sequelize.define(
  'TestCard',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    cost: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    tableName: 'test_cards', 
    timestamps: false,
  }
);

module.exports = TestCard;