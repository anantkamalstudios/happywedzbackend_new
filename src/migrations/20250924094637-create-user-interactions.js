
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user_interactions', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: { type: Sequelize.INTEGER, allowNull: false },
      item_type: { type: Sequelize.STRING(50), allowNull: false }, // e.g., 'venue' or 'vendor'
      item_id: { type: Sequelize.INTEGER, allowNull: false },
      interaction_type: { type: Sequelize.STRING(20), allowNull: false }, // e.g., 'like', 'view', 'wishlist'
      timestamp: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW'), allowNull: false }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('user_interactions');
  }
};
