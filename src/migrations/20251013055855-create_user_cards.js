"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("user_cards", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "users", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      template_card_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: { model: "einvite_cards", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      customized_data: {
        type: Sequelize.JSONB,
        allowNull: false,
        defaultValue: {},
      },
      card_status: {
        type: Sequelize.ENUM("draft", "published"),
        allowNull: false,
        defaultValue: "draft",
      },
      share_url: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: true,
      },
      is_downloaded: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      download_count: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      view_count: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });

    await queryInterface.addIndex("user_cards", ["user_id"]);
    await queryInterface.addIndex("user_cards", ["template_card_id"]);
    await queryInterface.addIndex("user_cards", ["card_status"]);
    await queryInterface.addIndex("user_cards", ["share_url"]);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable("user_cards");
  },
};
