// Skema Database (Tabel) - Tabel Log Kecurangan
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CheatLog = sequelize.define('CheatLog', {
    // Define attributes
    cheatType: {
        type: DataTypes.STRING,
        allowNull: false
    },
    timestamp: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
});

module.exports = CheatLog;
