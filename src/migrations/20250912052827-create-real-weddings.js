'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('real_weddings', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      title: { type: Sequelize.STRING, allowNull: false },
      slug: { type: Sequelize.STRING, allowNull: false, unique: true },
      date: { type: Sequelize.DATEONLY },
      city: { type: Sequelize.STRING },
      venues: { type: Sequelize.JSONB },
      bride: { type: Sequelize.JSONB },
      groom: { type: Sequelize.JSONB },
      story: { type: Sequelize.TEXT },
      events: { type: Sequelize.JSONB },
      vendors: { type: Sequelize.JSONB },
      gallery: { type: Sequelize.JSONB },
      highlights: { type: Sequelize.JSONB },
      credits: { type: Sequelize.JSONB },
      featured: { type: Sequelize.BOOLEAN, defaultValue: false },
      status: {
        type: Sequelize.ENUM('Draft', 'Pending Approval', 'Published', 'Rejected'),
        defaultValue: 'Draft'
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW')
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW')
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('real_weddings');
  }
};
