const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const PackageFeature = sequelize.define(
    "PackageFeature",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        package_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        feature: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
    },
    {
        tableName: "package_features",
        timestamps: true,
    }
);

module.exports = PackageFeature;
