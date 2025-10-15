'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('realWeddingsblogs', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      slug: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false,
      },
      date: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      city: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      venues: {
        type: Sequelize.ARRAY(Sequelize.STRING), // store list of venues
        allowNull: true,
      },
      bride: {
        type: Sequelize.JSONB, // { name, bio, attire, ... }
        allowNull: true,
      },
      groom: {
        type: Sequelize.JSONB, // { name, bio, attire, ... }
        allowNull: true,
      },
      story: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      events: {
        type: Sequelize.JSONB, // array of event objects
        allowNull: true,
      },
      vendors: {
        type: Sequelize.JSONB, // array of vendor objects
        allowNull: true,
      },
      gallery: {
        type: Sequelize.JSONB, // cover, highlights, allPhotos
        allowNull: true,
      },
      highlights: {
        type: Sequelize.JSONB, // themes, outfits, specialMoments
        allowNull: true,
      },
      credits: {
        type: Sequelize.JSONB, // photographer, makeup, decor
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM('Draft', 'Pending Approval', 'Published', 'Rejected'),
        defaultValue: 'Draft',
      },
      featured: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      images: {
        type: Sequelize.ARRAY(Sequelize.STRING), // file paths in upload/realwedding
        allowNull: true,
      },
      createdBy: {
        type: Sequelize.UUID, // reference to userId
        allowNull: false,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW'),
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('realWeddingsblogs');
  },
};