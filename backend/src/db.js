const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'hearthstone',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASS || '220797',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    port: process.env.DB_PORT || 5432,
    logging: false,
  }
);

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('DB connection successful');
  } catch (err) {
    console.error('Unable to connect to DB:', err);
  }
}

testConnection();

module.exports = sequelize;