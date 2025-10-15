"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class VendorSubCategory extends Model {
    static associate(models) {
      // Subcategory belongs to VendorType
      VendorSubCategory.belongsTo(models.VendorType, {
        foreignKey: "vendor_type_id",
        as: "vendorType",
      });

      // Subcategory has many subcategory data (vendor submissions)
      VendorSubCategory.hasMany(models.VendorSubCategoryData, {
        foreignKey: "vendor_subcategory_id",
        as: "subcategoryData",
      });
    }
  }

  VendorSubCategory.init(
    {
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      description: DataTypes.TEXT,
      vendor_type_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: "vendor_types", key: "id" },
      },
    },
    {
      sequelize,
      modelName: "VendorSubCategory",
      tableName: "vendor_subcategories",
      underscored: true,
      timestamps: true,
    }
  );

  return VendorSubCategory;
};
