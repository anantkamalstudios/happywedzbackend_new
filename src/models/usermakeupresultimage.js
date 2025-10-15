// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class UserMakeupResultImage extends Model {
//     static associate(models) {
//       UserMakeupResultImage.belongsTo(models.UserImage, {
//         foreignKey: "user_image_id",
//         as: "user_image",
//       });
//       UserMakeupResultImage.belongsTo(models.Product, {
//         foreignKey: "product_id",
//         as: "product",
//       });
//     }
//   }

//   UserMakeupResultImage.init(
//     {
//       user_image_id: { type: DataTypes.INTEGER, allowNull: false },
//       product_id: { type: DataTypes.INTEGER, allowNull: false },
//     },
//     {
//       sequelize,
//       modelName: "UserMakeupResultImage",
//       tableName: "user_makeup_result_image",
//     }
//   );

//   return UserMakeupResultImage;
// };
"use strict";

module.exports = (sequelize, DataTypes) => {
  const UserMakeupResultImage = sequelize.define(
    "UserMakeupResultImage",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      result_image_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      result_product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "user_makeup_result_image",
      timestamps: false, // we only have created_at, no updated_at
    }
  );

  // Define associations
  UserMakeupResultImage.associate = (models) => {
    UserMakeupResultImage.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "user",
    });
    UserMakeupResultImage.belongsTo(models.UserImage, {
      foreignKey: "result_image_id",
      as: "result_image",
    });
    UserMakeupResultImage.belongsTo(models.Product, {
      foreignKey: "result_product_id",
      as: "product",
    });
  };

  return UserMakeupResultImage;
};
