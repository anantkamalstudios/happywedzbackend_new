'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('vendors', {
      id: { 
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      businessName: { type: Sequelize.STRING, allowNull: false },
      email: { type: Sequelize.STRING, allowNull: false, unique: true },
      phone: { type: Sequelize.STRING, allowNull: false },
      city: { type: Sequelize.STRING, allowNull: false },
      vendor_type_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'vendor_types', key: 'id' },
        onDelete: 'CASCADE'
      },
      password: { type: Sequelize.STRING, allowNull: false },

      // Optional profile fields
      firstName: { type: Sequelize.STRING, allowNull: true },
      lastName: { type: Sequelize.STRING, allowNull: true },
      profileImage: { type: Sequelize.STRING, allowNull: true },
      years_in_business: { type: Sequelize.INTEGER, allowNull: true },
      state: { type: Sequelize.STRING, allowNull: true },
      zip: { type: Sequelize.STRING, allowNull: true },
      website: { type: Sequelize.STRING, allowNull: true },
      facebook_link: { type: Sequelize.STRING, allowNull: true },
      instagram_link: { type: Sequelize.STRING, allowNull: true },
      profile_completed: { type: Sequelize.BOOLEAN, defaultValue: false },

      status: {
        type: Sequelize.ENUM('pending', 'approved', 'rejected'),
        defaultValue: 'pending'
      },

      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('vendors');
  }
};
