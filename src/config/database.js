const { Sequelize } = require('sequelize');

// Create connection without database first to create it
const initializeDatabase = async () => {
    const tempSequelize = new Sequelize('', 'root', '', {
        host: 'localhost',
        dialect: 'mysql',
        logging: false
    });

    try {
        await tempSequelize.query(`CREATE DATABASE IF NOT EXISTS assessment_db;`);
        console.log('Database assessment_db created or already exists.');
    } catch (error) {
        console.error('Error creating database:', error);
    } finally {
        await tempSequelize.close();
    }
};

const sequelize = new Sequelize('assessment_db', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
});

const connectDB = async () => {
    await initializeDatabase();
    try {
        await sequelize.authenticate();
        console.log('MySQL Connected successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

module.exports = { sequelize, connectDB };
