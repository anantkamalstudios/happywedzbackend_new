"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class VendorType extends Model {
    static associate(models) {
      // 1 VendorType -> many Subcategories
      VendorType.hasMany(models.VendorSubCategory, {
        foreignKey: "vendor_type_id",
        as: "subcategories",
      });

      // 1 VendorType -> many Vendors (direct)
      VendorType.hasMany(models.Vendor, {
        foreignKey: "vendor_type_id",
        as: "vendors",
      });
    }
  }

  VendorType.init(
    {
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
      },
      description: DataTypes.TEXT,
      hero_image: {
        // <-- new attribute for image
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "VendorType",
      tableName: "vendor_types",
      underscored: true,
      timestamps: true, 
    }
  );

  return VendorType;
};
