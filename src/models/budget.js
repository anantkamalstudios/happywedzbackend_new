
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database"); // ✅ ensure db.js exports sequelize instance

const Budget = sequelize.define("Budget", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  vendor_type_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  vendor_subcategory_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  estimated_budget: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  final_cost: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  paid_amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
}, {
  tableName: "budgets",
  timestamps: true,
});

module.exports = Budget;
