
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const RequestPricing = sequelize.define(
  "RequestPricing",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    vendorId: { type: DataTypes.INTEGER, allowNull: false },
    firstName: { type: DataTypes.STRING, allowNull: false },
    lastName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    eventDate: { type: DataTypes.DATEONLY, allowNull: true },
    message: { type: DataTypes.TEXT, allowNull: true },
    quote: { type: DataTypes.JSONB, allowNull: true },
    planType: {
      type: DataTypes.ENUM("free", "basic", "premium"),
      allowNull: false,
      defaultValue: "free",
    },
    status: {
      type: DataTypes.ENUM(
        "pending",
        "replied",
        "accepted",
        "plan_selected",
        "paid",
        "booked",
        "declined"
      ),
      allowNull: false,
      defaultValue: "pending",
    },
    paymentStatus: {
      type: DataTypes.ENUM("pending", "success", "failed"),
      allowNull: false,
      defaultValue: "pending",
    },
    createdAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    updatedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    tableName: "request_pricings",
    freezeTableName: true,
    timestamps: true,
  }
);

module.exports = RequestPricing;