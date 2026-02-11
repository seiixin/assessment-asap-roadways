const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Message = sequelize.define('Message', {
    message: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    booking_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Message;
