"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class NewChecklist extends Model {
    static associate(models) {
      NewChecklist.belongsTo(models.User, { foreignKey: "userId" });
      NewChecklist.belongsTo(models.VendorSubCategory, {
        foreignKey: "vendor_subcategory_id",
        as: "subcategory",
      });
    }
  }

  NewChecklist.init(
    {
      userId: { type: DataTypes.INTEGER, allowNull: false },
      vendor_subcategory_id: { type: DataTypes.INTEGER, allowNull: false },
      text: { type: DataTypes.STRING, allowNull: false },
      start_date: { type: DataTypes.DATE, allowNull: false },
      wedding_date: { type: DataTypes.DATE, allowNull: false },
      days_left: { type: DataTypes.INTEGER },
      status: {
        type: DataTypes.ENUM("pending", "completed"),
        defaultValue: "pending",
      },
    },
    {
      sequelize,
      modelName: "NewChecklist",
      tableName: "new_checklists",
    }
  );

  return NewChecklist;
};
