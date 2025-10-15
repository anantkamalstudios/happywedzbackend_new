"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class VendorInbox extends Model {
    static associate(models) {
      VendorInbox.belongsTo(models.Vendor, {
        foreignKey: "vendorId",
        as: "vendor",
      });
      VendorInbox.belongsTo(models.RequestPricing, {
        foreignKey: "requestId",
        as: "request",
      });
    }
  }

  VendorInbox.init(
    {
      vendorId: { type: DataTypes.INTEGER, allowNull: false },
      requestId: { type: DataTypes.INTEGER, allowNull: false },
      isRead: { type: DataTypes.BOOLEAN, defaultValue: false },
      isArchived: { type: DataTypes.BOOLEAN, defaultValue: false },
    },
    {
      sequelize,
      modelName: "VendorInbox",
      tableName: "vendor_inbox",
      underscored: true,
      timestamps: true,
    }
  );

  return VendorInbox;
};