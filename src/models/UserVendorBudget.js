"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class UserVendorBudget extends Model {
    static associate(models) {
      UserVendorBudget.belongsTo(models.User, { foreignKey: "userId", as: "user" });
      UserVendorBudget.belongsTo(models.VendorType, { foreignKey: "vendor_type_id", as: "vendorType" });
      UserVendorBudget.belongsTo(models.VendorSubCategory, { foreignKey: "vendor_subcategory_id", as: "vendorSubCategory" });
    }
  }

  UserVendorBudget.init(
    {
      userId: { type: DataTypes.INTEGER, allowNull: false },
      vendor_type_id: { type: DataTypes.INTEGER, allowNull: false },
      vendor_subcategory_id: { type: DataTypes.INTEGER, allowNull: false },
      estimated_budget: DataTypes.FLOAT,
      final_cost: DataTypes.FLOAT,
      paid_amount: DataTypes.FLOAT,
    },
    {
      sequelize,
      modelName: "UserVendorBudget",
      tableName: "user_vendor_budgets",
    }
  );

  return UserVendorBudget;
};
