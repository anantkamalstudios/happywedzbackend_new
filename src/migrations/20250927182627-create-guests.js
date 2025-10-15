'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('guests', {
      id: { type: Sequelize.BIGINT, autoIncrement: true, primaryKey: true },

      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE'
      },

      firstName: { type: Sequelize.STRING, allowNull: false },
      lastName: { type: Sequelize.STRING },
      email: { type: Sequelize.STRING },
      phone: { type: Sequelize.STRING },

      rsvpStatus: {
        type: Sequelize.ENUM('pending', 'attending', 'not_attending'),
        defaultValue: 'pending'
      },

      group: { type: Sequelize.STRING },             // e.g. family/friends
      mealPreference: { type: Sequelize.STRING },    // veg/non-veg/etc
      plusOneAllowed: { type: Sequelize.BOOLEAN, defaultValue: false },
      plusOneName: { type: Sequelize.STRING },
      notes: { type: Sequelize.TEXT },

      createdAt: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updatedAt: { type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('guests');
  }
};
