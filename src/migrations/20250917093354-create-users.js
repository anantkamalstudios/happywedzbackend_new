'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('users', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: Sequelize.STRING, allowNull: false },
      email: { type: Sequelize.STRING, allowNull: false, unique: true },
      password: { type: Sequelize.STRING, allowNull: true },
      phone: { type: Sequelize.STRING, allowNull: true },
      role: { type: Sequelize.ENUM('user', 'vendor', 'admin'), defaultValue: 'user' },
      wedding_venue: { type: Sequelize.STRING, allowNull: true },
      country: { type: Sequelize.STRING, allowNull: true },
      city: { type: Sequelize.STRING, allowNull: true },
      wedding_date: { type: Sequelize.DATEONLY, allowNull: true },
      google_id: { type: Sequelize.STRING, allowNull: true, unique: true },
      otp: { type: Sequelize.STRING, allowNull: true },
      otp_expire: { type: Sequelize.DATE, allowNull: true },
      profile_image: { type: Sequelize.STRING, allowNull: true },
      cover_image: { type: Sequelize.STRING, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('users');
  }
};
