'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('guest_list', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
       userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE'
      },
      name: { type: Sequelize.STRING(100), allowNull: false },
      email: { type: Sequelize.STRING(100), allowNull: true },
      group: { type: Sequelize.STRING(50), allowNull: false },
      status: {
        type: Sequelize.ENUM('Attending', 'Pending', 'Declined'),
        allowNull: false,
        defaultValue: 'Pending'
      },
      type: {
        type: Sequelize.ENUM('Adults', 'Children'),
        allowNull: false,
        defaultValue: 'Adults'
      },
      menu: { type: Sequelize.STRING(50), allowNull: false, defaultValue: 'Regular' },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('guest_list');
  }
};
