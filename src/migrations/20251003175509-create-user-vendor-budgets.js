// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     await queryInterface.createTable('user_vendor_budgets', {
//       id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
//       userId: {
//         type: Sequelize.INTEGER,
//         allowNull: false,
//         references: { model: 'users', key: 'id' },
//         onDelete: 'CASCADE'
//       },
//       vendor_type_id: {
//         type: Sequelize.INTEGER,
//         allowNull: false,
//         references: { model: 'vendor_types', key: 'id' },
//         onDelete: 'CASCADE'
//       },
//       vendor_subcategory_id: {
//         type: Sequelize.INTEGER,
//         allowNull: false,
//         references: { model: 'vendor_subcategories', key: 'id' },
//         onDelete: 'CASCADE'
//       },
//       estimated_budget: { type: Sequelize.FLOAT, allowNull: true },
//       final_cost: { type: Sequelize.FLOAT, allowNull: true },
//       paid_amount: { type: Sequelize.FLOAT, allowNull: true },
//       createdAt: { type: Sequelize.DATE, defaultValue: Sequelize.literal('NOW()') },
//       updatedAt: { type: Sequelize.DATE, defaultValue: Sequelize.literal('NOW()') }
//     });
//   },

//   async down(queryInterface) {
//     await queryInterface.dropTable('user_vendor_budgets');
//   }
// };


'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class UserVendorBudget extends Model {
    static associate(models) {
      UserVendorBudget.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
      UserVendorBudget.belongsTo(models.VendorType, { foreignKey: 'vendor_type_id', as: 'vendorType' });
      UserVendorBudget.belongsTo(models.VendorSubCategory, { foreignKey: 'vendor_subcategory_id', as: 'vendorSubCategory' });
    }
  }

  UserVendorBudget.init({
    userId: { type: DataTypes.INTEGER, allowNull: false },
    vendor_type_id: { type: DataTypes.INTEGER, allowNull: false },
    vendor_subcategory_id: { type: DataTypes.INTEGER, allowNull: false },
    estimated_budget: DataTypes.FLOAT,
    final_cost: DataTypes.FLOAT,
    paid_amount: DataTypes.FLOAT,
  }, {
    sequelize,
    modelName: 'UserVendorBudget',
    tableName: 'user_vendor_budgets',
  });

  return UserVendorBudget;
};

