const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const ServiceM8Booking = sequelize.define('ServiceM8Booking', {
    serviceM8_id: {
        type: DataTypes.STRING,
        allowNull: false
    },
    original_booking_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false
    },
    technician: {
        type: DataTypes.STRING,
        allowNull: true
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

module.exports = ServiceM8Booking;
