const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const CardPurchase = sequelize.define(
  "CardPurchase",
  {
    id: {
      type: DataTypes.INTEGER,
      defaultValue: DataTypes.INTEGER,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id",
      validate: {
        notEmpty: { msg: "User ID is required" },
      },
    },
    userCardId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "user_card_id",
      validate: {
        notEmpty: { msg: "User card ID is required" },
      },
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 299.0,
      validate: {
        min: 0,
      },
    },
    paymentStatus: {
      type: DataTypes.ENUM("pending", "completed", "failed"),
      allowNull: false,
      defaultValue: "pending",
      field: "payment_status",
    },
    transactionId: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
      field: "transaction_id",
    },
    paymentMethod: {
      type: DataTypes.STRING,
      allowNull: true,
      field: "payment_method",
    },
    paymentGatewayResponse: {
      type: DataTypes.JSONB,
      allowNull: true,
      field: "payment_gateway_response",
    },
  },
  {
    tableName: "card_purchases",
    underscored: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

CardPurchase.associate = (models) => {
  CardPurchase.belongsTo(models.UserCard, {
    foreignKey: "userCardId",
    as: "userCard",
  });
};

module.exports = CardPurchase;
