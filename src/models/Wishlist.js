"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Wishlist extends Model {
    static associate(models) {
      Wishlist.belongsTo(models.VendorSubCategoryData, {
        foreignKey: "vendor_services_id",
        as: "vendorService",
      });
    }
  }

  Wishlist.init(
    {
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      vendor_services_id: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
      sequelize,
      modelName: "Wishlist",
      tableName: "wishlists",
    }
  );

  return Wishlist;
};









// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class Wishlist extends Model {
//     static associate(models) {
//       Wishlist.belongsTo(models.VendorSubCategoryData, {
//         foreignKey: "vendor_services_id",
//         as: "vendorService",
//       });
//     }
//   }

//   Wishlist.init(
//     {
//       user_id: { type: DataTypes.INTEGER, allowNull: false },
//       vendor_services_id: { type: DataTypes.INTEGER, allowNull: false },
//     },
//     {
//       sequelize,
//       modelName: "Wishlist",
//       tableName: "wishlists",
//     }
//   );

//   return Wishlist;
// };
