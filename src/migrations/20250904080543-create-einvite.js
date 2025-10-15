'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('einvite', {
      id: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      card_type: {
        type: Sequelize.TEXT,
        allowNull: false,
        defaultValue: 'Wedding E-Invitations',
      },
      thumbnail_url: {
        type: Sequelize.TEXT,
      },
      background_url: {
        type: Sequelize.TEXT,
      },
      label: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      default_text: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      x: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      y: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      font_size: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      color: {
        type: Sequelize.STRING(9),
        allowNull: false,
        defaultValue: '#000000',
      },
      font_family: {
        type: Sequelize.TEXT,
        allowNull: false,
        defaultValue: 'Arial',
      },
      position: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      deleted_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('einvite');
  },
};
