const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const PremiumPackage = sequelize.define(
    "PremiumPackage",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        type: {
            type: DataTypes.STRING(50),
            allowNull: false,
        },
        popular: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
    },
    {
        tableName: "premium_packages",
        timestamps: true,
    }
);

module.exports = PremiumPackage;
