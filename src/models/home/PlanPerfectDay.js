const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const PlanPerfectDay = sequelize.define("PlanPerfectDay", {
    title: DataTypes.STRING,
    img: DataTypes.STRING,
    desc: DataTypes.STRING,
    data: DataTypes.JSONB,
    isDeleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, { tableName: "PlanPerfectDay", timestamps: true });

module.exports = PlanPerfectDay;
