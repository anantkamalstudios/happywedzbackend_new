"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class VenueFetch extends Model {
    static associate(models) {
      VenueFetch.hasMany(models.VendorSubCategoryData, { foreignKey: "vendor_id", as: "subcategories" });
    }
  }

  VenueFetch.init(
    {
      name: { type: DataTypes.STRING, allowNull: true },
      type: { type: DataTypes.STRING, allowNull: true },
      city: { type: DataTypes.STRING, allowNull: true },
      rating: { type: DataTypes.FLOAT, allowNull: true },
      price: { type: DataTypes.FLOAT, allowNull: true },
      description: { type: DataTypes.STRING, allowNull: true },
      capacity: { type: DataTypes.INTEGER, allowNull: true },
    },
    {
      sequelize,
      modelName: "VenueFetch",
      tableName: "venues_fetch",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: false,
    }
  );

  return VenueFetch;
};
