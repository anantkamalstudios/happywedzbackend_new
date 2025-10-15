"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Blogs", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      type: {
        type: Sequelize.ENUM("hero", "post"),
        allowNull: false,
      },
      heroTitle: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      heroSubtitle: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      postTitle: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      postCategory: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      postDescription: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      postTags: {
        type: Sequelize.JSON,  // JSON array for tags
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM("draft", "published"),
        defaultValue: "draft",
      },
      images: {
        type: Sequelize.STRING, // single image path
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Blogs");
  },
};
