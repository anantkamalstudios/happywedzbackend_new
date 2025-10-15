"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Expense extends Model {}
  Expense.init(
    {
      userId: DataTypes.INTEGER,
      categoryId: DataTypes.INTEGER,
      subcategoryId: DataTypes.INTEGER,
      estimatedBudget: DataTypes.FLOAT,
      finalCost: DataTypes.FLOAT,
      paid: DataTypes.FLOAT,
    },
    { sequelize, modelName: "Expense", tableName: "expenses" }
  );
  return Expense;
};
