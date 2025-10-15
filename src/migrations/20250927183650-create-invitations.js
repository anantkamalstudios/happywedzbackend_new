'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('invitations', {
      id: { type: Sequelize.BIGINT, autoIncrement: true, primaryKey: true },

      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE'
      },

      guestId: {
        type: Sequelize.BIGINT,
        allowNull: false,
        references: { model: 'guests', key: 'id' },
        onDelete: 'CASCADE'
      },

      status: {
        type: Sequelize.ENUM('sent', 'opened', 'accepted', 'declined'),
        defaultValue: 'sent'
      },

      sentAt: { type: Sequelize.DATE },
      respondedAt: { type: Sequelize.DATE },

      createdAt: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updatedAt: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('invitations');
  }
};
