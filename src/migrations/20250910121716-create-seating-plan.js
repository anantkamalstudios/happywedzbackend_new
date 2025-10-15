'use strict';


module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('seating_plan', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      guest_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'guest_list', key: 'id' },
        onDelete: 'CASCADE'
      },
      table_number: { type: Sequelize.INTEGER },
      seat_number: { type: Sequelize.INTEGER },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('seating_plan');
  }
};