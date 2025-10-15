"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class VendorsFetch extends Model {
    static associate(models) {
      VendorsFetch.hasMany(models.VendorSubCategoryData, { foreignKey: "vendor_id", as: "subcategories" });
    }
  }

  VendorsFetch.init(
    {
      name: { type: DataTypes.STRING, allowNull: true },
      type: { type: DataTypes.STRING, allowNull: true },
      city: { type: DataTypes.STRING, allowNull: true },
      rating: { type: DataTypes.FLOAT, allowNull: true },
      price: { type: DataTypes.FLOAT, allowNull: true },
      description: { type: DataTypes.STRING, allowNull: true },
    },
    {
      sequelize,
      modelName: "VendorsFetch",
      tableName: "vendors_fetch",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: false,
    }
  );

  return VendorsFetch;
};
