const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');

let sequelize;

const connectDB = async () => {
  if (sequelize) {
    return sequelize;
  }

  // Create database if it doesn't exist
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
    });
    await connection.query(`CREATE DATABASE IF NOT EXISTS assessment_db;`);
    await connection.end();
  } catch (error) {
    console.error('Error ensuring database exists:', error);
  }

  if (!global.sequelize) {
      global.sequelize = new Sequelize('assessment_db', 'root', '', {
        host: 'localhost',
        dialect: 'mysql',
        logging: false,
        dialectModule: require('mysql2'),
      });
  }
  
  sequelize = global.sequelize;

  try {
    await sequelize.authenticate();
    console.log('MySQL Connected successfully.');
    // Sync models is usually not done here in Next.js production, 
    // but for this assessment setup it's fine.
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }

  return sequelize;
};

// Initialize the instance immediately for models that require it synchronously?
// Models require `sequelize` instance. In Next.js/Serverless, this is tricky.
// However, the original models: `const User = sequelize.define(...)`
// This expects `sequelize` to be exported and valid immediately.

// Fix: We must export a valid Sequelize instance immediately, even if not connected yet.
if (!global.sequelize) {
  global.sequelize = new Sequelize('assessment_db', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false,
    dialectModule: require('mysql2'),
  });
}
sequelize = global.sequelize;

module.exports = { sequelize, connectDB };
