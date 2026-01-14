// Skema Database (Tabel) - Exam
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Exam = sequelize.define('Exam', {
    // Define attributes
    title: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = Exam;
