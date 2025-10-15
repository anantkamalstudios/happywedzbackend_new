const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const InspirationTeasers = sequelize.define("InspirationTeasers", {
    title: DataTypes.STRING,
    category: DataTypes.STRING,
    desc: DataTypes.STRING,
    image: DataTypes.STRING,
    data: DataTypes.JSONB,
    isDeleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, { tableName: "InspirationTeasers", timestamps: true });

module.exports = InspirationTeasers;
