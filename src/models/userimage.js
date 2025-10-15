// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class UserImage extends Model {
//     static associate(models) {
//       UserImage.hasMany(models.UserMakeupResultImage, {
//         foreignKey: "user_image_id",
//         as: "makeup_results",
//       });
//     }
//   }

//   UserImage.init(
//     {
//       filename: { type: DataTypes.STRING, allowNull: false },
//       path: { type: DataTypes.STRING, allowNull: false },
//       mimetype: { type: DataTypes.STRING, allowNull: false },
//       size: { type: DataTypes.INTEGER, allowNull: false },
//       image_type: {
//         type: DataTypes.ENUM("ORIGINAL", "RESULT"),
//         defaultValue: "ORIGINAL",
//       },
//     },
//     { sequelize, modelName: "UserImage", tableName: "user_images" }
//   );

//   return UserImage;
// };
"use strict";
const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/database"); // adjust path to your db config

const ImageTypeEnum = ["ORIGINAL", "RESULT"];

class UserImage extends Model {}

UserImage.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    filename: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    content_type: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    size_bytes: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    data: {
      type: DataTypes.BLOB("long"), // BYTEA in Postgres
      allowNull: false,
    },
    image_type: {
      type: DataTypes.ENUM(...ImageTypeEnum),
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: "UserImage",
    tableName: "user_images",
    timestamps: false, // because you already have created_at
  }
);

module.exports = UserImage;
