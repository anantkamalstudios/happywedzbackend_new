"use strict";

module.exports = (sequelize, DataTypes) => {
    const TwoSoulCategory = sequelize.define(
        "TwoSoulCategory",
        {
            type: { type: DataTypes.ENUM("bride", "groom"), allowNull: false },
            name: { type: DataTypes.STRING, allowNull: false },
            slug: { type: DataTypes.STRING, allowNull: false, unique: true },
        },
        {
            tableName: "two_soul_categories",
            underscored: true,
            timestamps: true,
            createdAt: "created_at",
            updatedAt: "updated_at",
        }
    );

    TwoSoulCategory.associate = (models) => {
        TwoSoulCategory.hasMany(models.TwoSoul, {
            foreignKey: "category_id",
            as: "twoSouls",
        });
    };

    return TwoSoulCategory;
};
