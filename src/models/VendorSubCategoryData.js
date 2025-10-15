"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class VendorSubCategoryData extends Model {
    static associate(models) {
      VendorSubCategoryData.belongsTo(models.Vendor, {
        foreignKey: "vendor_id",
        as: "vendor",
      });
      
      VendorSubCategoryData.belongsTo(models.VendorSubCategory, {
        foreignKey: "vendor_subcategory_id",
        as: "subcategory",
      });
    //   VendorSubCategoryData.belongsTo(models.VendorsFetch, { foreignKey: "vendor_id", as: "vendor" });
    //   VendorSubCategoryData.belongsTo(models.VenueFetch, { foreignKey: "vendor_id", as: "venue" });
    }
  }

  VendorSubCategoryData.init(
    {
      vendor_id: { type: DataTypes.INTEGER, allowNull: false }, 
      vendor_subcategory_id: { type: DataTypes.INTEGER, allowNull: false },
      attributes: { type: DataTypes.JSONB, allowNull: false }, // dynamic fields like capacity, price, timing
      media: { type: DataTypes.JSONB, allowNull: true }, // images, videos
    },
    {
      sequelize,
      modelName: "VendorSubCategoryData",
      tableName: "vendor_subcategory_data",
      underscored: true,
      timestamps: true, 
    }
  );

  return VendorSubCategoryData;
};
