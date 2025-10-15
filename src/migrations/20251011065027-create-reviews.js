"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("reviews", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      vendor_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      rating_quality: { type: Sequelize.INTEGER, allowNull: false },
      rating_responsiveness: { type: Sequelize.INTEGER, allowNull: false },
      rating_professionalism: { type: Sequelize.INTEGER, allowNull: false },
      rating_value: { type: Sequelize.INTEGER, allowNull: false },
      rating_flexibility: { type: Sequelize.INTEGER, allowNull: false },
      title: { type: Sequelize.STRING, allowNull: false },
      comment: { type: Sequelize.STRING(75), allowNull: true },
      happywedz_helped: { type: Sequelize.BOOLEAN, allowNull: true },
      guest_count: { type: Sequelize.INTEGER, allowNull: true },
      spent: { type: Sequelize.INTEGER, allowNull: true },
      media: { type: Sequelize.JSON, allowNull: true, defaultValue: [] },
      vendor_reply: { type: Sequelize.TEXT, allowNull: true },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("NOW"),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("NOW"),
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("reviews");
  },
};