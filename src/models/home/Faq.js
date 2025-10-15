const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const Faq = sequelize.define("Faq", {
    question: DataTypes.STRING,
    answer: DataTypes.TEXT,
    data: DataTypes.JSONB,
    isDeleted: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: "faqs", timestamps: true });

module.exports = Faq;
