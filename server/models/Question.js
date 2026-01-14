// Skema Database (Tabel) - Question
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Question = sequelize.define('Question', {
    // Define attributes
    text: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = Question;
