
// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class Checklist extends Model {
//     static associate(models) {
//       Checklist.belongsTo(models.User, {
//         foreignKey: "user_id",
//         as: "user",
//       });

//       Checklist.belongsTo(models.VendorType, {
//         foreignKey: "category",
//         as: "vendorType",
//       });
//     }
//   }

//   Checklist.init(
//     {
//       user_id: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//       },
//       category: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//       },
//       title: {
//         type: DataTypes.STRING,
//         allowNull: false,
//       },
//       period: {
//         type: DataTypes.STRING,
//         allowNull: false,
//       },
//       status: {
//         type: DataTypes.ENUM("pending", "completed"),
//         allowNull: false,
//         defaultValue: "pending",
//       },
//     },
//     {
//       sequelize,
//       modelName: "Checklist",
//       tableName: "checklists",
//       underscored: true,
//       timestamps: true,
//     }
//   );

//   return Checklist;
// };






"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Checklist extends Model {
    static associate(models) {
      Checklist.belongsTo(models.User, {
        foreignKey: "user_id",
        as: "user",
      });

      Checklist.belongsTo(models.VendorType, {
        foreignKey: "category",
        as: "vendorType",
      });
    }
  }

  Checklist.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      category: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      period: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM("pending", "completed"),
        allowNull: false,
        defaultValue: "pending",
      },
    },
    {
      sequelize,
      modelName: "Checklist",
      tableName: "checklists",
      underscored: true,
      timestamps: true,
    }
  );

  return Checklist;
};






