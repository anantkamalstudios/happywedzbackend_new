const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const PopularVenues = sequelize.define("PopularVenues", {
    title: DataTypes.STRING,
    image: DataTypes.STRING,
    data: DataTypes.JSONB,
    city: DataTypes.JSONB,
    isDeleted: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: "popular_venues", timestamps: true });

module.exports = PopularVenues;
