// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class Product extends Model {
//     static associate(models) {
//       Product.hasMany(models.UserMakeupResultImage, {
//         foreignKey: "product_id",
//         as: "makeup_results",
//       });
//     }
//   }

//   Product.init(
//     {
//       product_category: { type: DataTypes.STRING, allowNull: false },
//       product_detailed_category: { type: DataTypes.STRING, allowNull: false },
//       product_name: { type: DataTypes.STRING, allowNull: false },
//       brand_name: { type: DataTypes.STRING, allowNull: false },
//       price: { type: DataTypes.FLOAT, allowNull: false },
//       product_color_hex: { type: DataTypes.STRING },
//       description: { type: DataTypes.TEXT },
//       product_image_path: { type: DataTypes.STRING },
//     },
//     { sequelize, modelName: "Product", tableName: "products" }
//   );

//   return Product;
// };

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Product = sequelize.define(
  "Product",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    product_category: { type: DataTypes.STRING, allowNull: false },
    product_detailed_category: { type: DataTypes.STRING, allowNull: false },
    product_name: { type: DataTypes.STRING, allowNull: false },
    brand_name: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.FLOAT, allowNull: false },
    product_color_hex: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    product_real_image: { type: DataTypes.BLOB("long"), allowNull: false },
    product_real_image_type: { type: DataTypes.STRING, allowNull: false },
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    tableName: "products",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = Product;
