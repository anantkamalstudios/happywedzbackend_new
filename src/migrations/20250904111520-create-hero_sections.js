'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('hero_sections', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      subtitle: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      image: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      navbar_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'navbars',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      is_deleted: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    await queryInterface.addIndex('hero_sections', ['navbar_id'], {
      name: 'idx_hero_sections_navbar_id',
    });

    await queryInterface.addIndex('hero_sections', ['is_deleted'], {
      name: 'idx_hero_sections_is_deleted',
    });
  },

  async down(queryInterface) {
    await queryInterface.removeIndex('hero_sections', 'idx_hero_sections_navbar_id');
    await queryInterface.removeIndex('hero_sections', 'idx_hero_sections_is_deleted');
    await queryInterface.dropTable('hero_sections');
  },
};
