"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("photography", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      title: { type: Sequelize.STRING(200), allowNull: false },
      photography_type_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "photography_types", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      photography_category_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "photography_categories", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      description: { type: Sequelize.TEXT },
      photographer_name: { type: Sequelize.STRING(100) },
      city_name: { type: Sequelize.STRING(100) },
      tags: { type: Sequelize.ARRAY(Sequelize.STRING), allowNull: true },
      likes: { type: Sequelize.INTEGER, defaultValue: 0 },
      thumbnails: { type: Sequelize.JSON, allowNull: true },
      images: { type: Sequelize.JSON, allowNull: true },
      status: { type: Sequelize.STRING(50), defaultValue: "active" },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("photography");
  },
};
