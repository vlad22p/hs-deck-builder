const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Card = sequelize.define(
  'Card',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },
    collectible: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    slug: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    cost: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    classId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'classid',
    },
    multiClassIds: {
      type: DataTypes.JSON,
      allowNull: true,
      field: 'multiclassids',
    },
    cardTypeId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'cardtypeid',
    },
    cardSetId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'cardsetid',
    },
    rarityId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'rarityid',
    },
    attack: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    health: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    text: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    flavorText: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'flavortext',
    },
    artistName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      field: 'artistname',
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    imageGold: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'imagegold',
    },
    cropImage: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'cropimage',
    },
    keywordIds: {
      type: DataTypes.JSON,
      allowNull: true,
      field: 'keywordids',
    },
    isZilliaxFunctionalModule: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: 'iszilliaxfunctionalmodule',
    },
    isZilliaxCosmeticModule: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: 'iszilliaxcosmeticmodule',
    },
  },
  {
    tableName: 'cards',
    timestamps: false,
  }
);

module.exports = Card;