// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class BudgetEntry extends Model {
//     static associate(models) {
//       BudgetEntry.belongsTo(models.User, {
//         foreignKey: "user_id",
//         as: "user",
//       });

//       BudgetEntry.belongsTo(models.VendorType, {
//         foreignKey: "vendor_type_id",
//         as: "vendorType",
//       });

//       BudgetEntry.belongsTo(models.VendorSubCategory, {
//         foreignKey: "vendor_subcategory_id",
//         as: "subcategory",
//       });
//     }
//   }

//   BudgetEntry.init(
//     {
//       estimated_budget: DataTypes.FLOAT,
//       final_cost: DataTypes.FLOAT,
//       paid_amount: DataTypes.FLOAT,
//     },
//     {
//       sequelize,
//       modelName: "BudgetEntry",
//       tableName: "budget_entries",
//       underscored: true,
//       timestamps: true,
//     }
//   );

//   return BudgetEntry;
// };
// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class BudgetEntry extends Model {
//     static associate(models) {
//       BudgetEntry.belongsTo(models.User, {
//         foreignKey: "user_id",
//         as: "user",
//       });
//       BudgetEntry.belongsTo(models.VendorType, {
//         foreignKey: "vendor_type_id",
//         as: "vendorType",
//       });
//       BudgetEntry.belongsTo(models.VendorSubCategory, {
//         foreignKey: "vendor_subcategory_id",
//         as: "subcategory",
//       });
//     }
//   }

//   BudgetEntry.init(
//     {
//       user_id: { type: DataTypes.INTEGER, allowNull: false },
//       vendor_type_id: { type: DataTypes.INTEGER, allowNull: false },
//       vendor_subcategory_id: { type: DataTypes.INTEGER, allowNull: false },
//       estimated_budget: { type: DataTypes.FLOAT, defaultValue: 0 },
//       final_cost: { type: DataTypes.FLOAT, defaultValue: 0 },
//       paid_amount: { type: DataTypes.FLOAT, defaultValue: 0 },
//     },
//     {
//       sequelize,
//       modelName: "BudgetEntry",
//       tableName: "budget_entries",
//       underscored: true,
//       timestamps: true, // uses created_at & updated_at
//     }
//   );

//   return BudgetEntry;
// };
"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class BudgetEntry extends Model {
    static associate(models) {
      BudgetEntry.belongsTo(models.User, { foreignKey: "userId", as: "user" });
      BudgetEntry.belongsTo(models.VendorType, { foreignKey: "vendor_type_id", as: "vendorType" });
      BudgetEntry.belongsTo(models.VendorSubCategory, { foreignKey: "vendor_subcategory_id", as: "subcategory" });
    }
  }

  BudgetEntry.init(
    {
      userId: { type: DataTypes.INTEGER, allowNull: false },
      vendor_type_id: { type: DataTypes.INTEGER, allowNull: false },
      vendor_subcategory_id: { type: DataTypes.INTEGER, allowNull: false },
      estimated_budget: { type: DataTypes.FLOAT, defaultValue: 0 },
      final_cost: { type: DataTypes.FLOAT, defaultValue: 0 },
      paid_amount: { type: DataTypes.FLOAT, defaultValue: 0 },
    },
    {
      sequelize,
      modelName: "BudgetEntry",
      tableName: "budget_entries",
      timestamps: true,
      underscored: false, // Use camelCase columns
    }
  );

  return BudgetEntry;
};

