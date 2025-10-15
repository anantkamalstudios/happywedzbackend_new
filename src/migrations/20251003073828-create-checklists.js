'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // 1️⃣ Create ENUM type for checklist status
    await queryInterface.sequelize.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'checklist_status_enum') THEN
          CREATE TYPE checklist_status_enum AS ENUM ('pending', 'completed');
        END IF;
      END$$;
    `);

    // 2️⃣ Create the table
    await queryInterface.createTable('checklists', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      category: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'vendor_types', key: 'id' },
        onDelete: 'CASCADE',
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      period: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      status: {
        type: 'checklist_status_enum',
        allowNull: false,
        defaultValue: 'pending',
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    // Drop table
    await queryInterface.dropTable('checklists');

    // Drop ENUM type
    await queryInterface.sequelize.query(`
      DROP TYPE IF EXISTS checklist_status_enum;
    `);
  },
};
