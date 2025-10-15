// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class PhotographyType extends Model {
//     static associate(models) {
//       // 1 type → many categories
//       PhotographyType.hasMany(models.PhotographyCategory, {
//         foreignKey: "photography_type_id",
//         as: "categories",
//       });
//     }
//   }

//   PhotographyType.init(
//     {
//       name: { type: DataTypes.STRING(100), allowNull: false, unique: true },
//       description: DataTypes.TEXT,
//       hero_image: { type: DataTypes.STRING, allowNull: true },
//     },
//     {
//       sequelize,
//       modelName: "PhotographyType",
//       tableName: "photography_types",
//       underscored: true,
//       timestamps: true,
//     }
//   );

//   return PhotographyType;
// };
"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class PhotographyType extends Model {
    static associate(models) {
      // 1 type → many categories
      PhotographyType.hasMany(models.PhotographyCategory, {
        foreignKey: "photography_type_id",
        as: "categories",
      });
    }
  }

  PhotographyType.init(
    {
      name: { type: DataTypes.STRING(100), allowNull: false, unique: true },
      description: DataTypes.TEXT,
      hero_image: { type: DataTypes.STRING, allowNull: true },
    },
    {
      sequelize,
      modelName: "PhotographyType",
      tableName: "photography_types",
      underscored: true,
      timestamps: true,
    }
  );

  return PhotographyType;
};
