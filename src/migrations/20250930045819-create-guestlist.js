'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Create ENUM types with explicit names (so no auto-generated conflicts)
    await queryInterface.sequelize.query(`
      CREATE TYPE guest_list_status_enum AS ENUM ('Attending', 'Not Attending', 'Pending');
      CREATE TYPE guest_list_type_enum AS ENUM ('Adult', 'Child');
      CREATE TYPE guest_list_menu_enum AS ENUM ('Veg', 'NonVeg', 'All');
    `);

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
      group: { type: Sequelize.STRING(50), allowNull: true },

      status: {
        type: 'guest_list_status_enum',
        allowNull: false,
        defaultValue: 'Pending'
      },
      type: {
        type: 'guest_list_type_enum',
        allowNull: false
      },
      menu: {
        type: 'guest_list_menu_enum',
        allowNull: false
      },

      companions: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      seat_number: { type: Sequelize.STRING(20), allowNull: true },

      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('guest_list');

    // Drop ENUM types explicitly
    await queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS guest_list_status_enum;
      DROP TYPE IF EXISTS guest_list_type_enum;
      DROP TYPE IF EXISTS guest_list_menu_enum;
    `);
  }
};
