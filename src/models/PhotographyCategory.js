"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class PhotographyCategory extends Model {
    static associate(models) {
      PhotographyCategory.belongsTo(models.PhotographyType, {
        foreignKey: "photography_type_id",
        as: "type",
      });
    }
  }

  PhotographyCategory.init(
    {
      name: { type: DataTypes.STRING(100), allowNull: false },
      description: DataTypes.TEXT,
      photography_type_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: "photography_types", key: "id" },
      },
    },
    {
      sequelize,
      modelName: "PhotographyCategory",
      tableName: "photography_categories",
      underscored: true,
      timestamps: true,
    }
  );

  return PhotographyCategory;
};
