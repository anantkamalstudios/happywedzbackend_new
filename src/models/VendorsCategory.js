"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class VendorsCategory extends Model {
        static associate(models) {
        
        }
    }

    VendorsCategory.init(
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            section: {
                type: DataTypes.ENUM("hero", "vendors"),
                allowNull: false,
            },
            image: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            category: {
                type: DataTypes.STRING,
                allowNull: true,
                unique: "vendors_categories_category_unique_for_vendors", // matches migration index
            },
            created_at: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
            updated_at: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
        },
        {
            sequelize,
            modelName: "VendorsCategory",
            tableName: "vendors_categories",
            timestamps: false, // using custom timestamp columns
            underscored: true,
        }
    );

    return VendorsCategory;
};
