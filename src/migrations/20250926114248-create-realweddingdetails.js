'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Drop existing table if it already exists (optional, only if you want to recreate fresh)
    // await queryInterface.dropTable('real_wedding_details');

    await queryInterface.createTable('real_wedding_details', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,  // ✅ Auto increment for IDs
        allowNull: false
      },
      title: Sequelize.STRING,
      slug: { type: Sequelize.STRING, unique: true },
      wedding_date: Sequelize.DATEONLY,
      city: Sequelize.STRING,
      venues: Sequelize.JSONB,
      bride_name: Sequelize.STRING,
      bride_bio: Sequelize.TEXT,
      groom_name: Sequelize.STRING,
      groom_bio: Sequelize.TEXT,
      story: Sequelize.TEXT,
      events: Sequelize.JSONB,
      vendors: Sequelize.JSONB,
      cover_photo: Sequelize.STRING,
      highlight_photos: Sequelize.JSONB,
      all_photos: Sequelize.JSONB,
      themes: Sequelize.JSONB,
      bride_outfit: Sequelize.STRING,
      groom_outfit: Sequelize.STRING,
      special_moments: Sequelize.TEXT,
      photographer: Sequelize.STRING,
      makeup: Sequelize.STRING,
      decor: Sequelize.STRING,
      additional_credits: Sequelize.JSONB,
      status: {
        type: Sequelize.ENUM('draft', 'pending', 'published', 'rejected'),
        defaultValue: 'pending'
      },
      featured: { type: Sequelize.BOOLEAN, defaultValue: false },
      user_id: Sequelize.INTEGER,
      user_email: Sequelize.STRING,
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW')
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW')
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('real_wedding_details');
  }
};
