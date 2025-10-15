'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // ---------------- WISHLIST ----------------
    await queryInterface.createTable('wishlist', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'users', key: 'id' }, onDelete: 'CASCADE' },
      sub_vendor_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'sub_vendors', key: 'id' }, onDelete: 'CASCADE' },
      title: { type: Sequelize.STRING(100), allowNull: false },
      subtitle: { type: Sequelize.STRING(150) },
      status: { type: Sequelize.STRING(30), allowNull: false, defaultValue: 'Evaluating' },
      rating: { type: Sequelize.INTEGER, defaultValue: 0 },
      pricing: { type: Sequelize.STRING(50) },
      phone: { type: Sequelize.STRING(20) },
      note: { type: Sequelize.STRING(255) },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
    });

    // ---------------- MESSAGES (GLOBAL) ----------------
    await queryInterface.createTable('messages', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      sender_id: { type: Sequelize.INTEGER, allowNull: false },
      receiver_id: { type: Sequelize.INTEGER, allowNull: false },
      module: { type: Sequelize.STRING(50), defaultValue: 'general' }, // e.g., wishlist, booking, contact
      reference_id: { type: Sequelize.INTEGER, allowNull: true }, // related entity
      message: { type: Sequelize.TEXT, allowNull: false },
      read_status: { type: Sequelize.BOOLEAN, defaultValue: false },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
    });

    // ---------------- NOTIFICATIONS (GLOBAL) ----------------
    await queryInterface.createTable('notifications', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: { type: Sequelize.INTEGER, allowNull: false },
      module: { type: Sequelize.STRING(50), defaultValue: 'general' },
      reference_id: { type: Sequelize.INTEGER, allowNull: true },
      message: { type: Sequelize.TEXT, allowNull: false },
      read_status: { type: Sequelize.BOOLEAN, defaultValue: false },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('notifications');
    await queryInterface.dropTable('messages');
    await queryInterface.dropTable('wishlist');
  }
};
