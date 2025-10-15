"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Review extends Model {
    static associate(models) {
      Review.belongsTo(models.User, { foreignKey: "user_id", as: "user" });
      Review.belongsTo(models.Vendor, {
        foreignKey: "vendor_id",
        as: "vendor",
      });
    }
  }

  Review.init(
    {
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      vendor_id: { type: DataTypes.INTEGER, allowNull: false },

      // Ratings
      rating_quality: { type: DataTypes.INTEGER, allowNull: false },
      rating_responsiveness: { type: DataTypes.INTEGER, allowNull: false },
      rating_professionalism: { type: DataTypes.INTEGER, allowNull: false },
      rating_value: { type: DataTypes.INTEGER, allowNull: false },
      rating_flexibility: { type: DataTypes.INTEGER, allowNull: false },

      title: { type: DataTypes.STRING, allowNull: false },
      comment: { type: DataTypes.STRING(75), allowNull: true },

      happywedz_helped: { type: DataTypes.BOOLEAN, allowNull: true },
      guest_count: { type: DataTypes.INTEGER, allowNull: true },
      spent: { type: DataTypes.INTEGER, allowNull: true },

      media: { type: DataTypes.JSON, allowNull: true, defaultValue: [] },
      vendor_reply: { type: DataTypes.TEXT, allowNull: true },
    },
    {
      sequelize,
      modelName: "Review",
      tableName: "reviews",
      underscored: true,
      timestamps: true,
    }
  );

  return Review;
};