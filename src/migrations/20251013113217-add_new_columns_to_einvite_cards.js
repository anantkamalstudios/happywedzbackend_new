"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("einvite_cards", "is_template", {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    });

    await queryInterface.addColumn("einvite_cards", "owner_user_id", {
      type: Sequelize.UUID,
      allowNull: true,
    });

    await queryInterface.addColumn("einvite_cards", "original_template_id", {
      type: Sequelize.UUID,
      allowNull: true,
      references: { model: "einvite_cards", key: "id" },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });

    // Optional helpful indexes
    await queryInterface.addIndex("einvite_cards", ["is_template"]);
    await queryInterface.addIndex("einvite_cards", ["owner_user_id"]);
    await queryInterface.addIndex("einvite_cards", ["original_template_id"]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeIndex("einvite_cards", ["original_template_id"]);
    await queryInterface.removeIndex("einvite_cards", ["owner_user_id"]);
    await queryInterface.removeIndex("einvite_cards", ["is_template"]);
    await queryInterface.removeColumn("einvite_cards", "original_template_id");
    await queryInterface.removeColumn("einvite_cards", "owner_user_id");
    await queryInterface.removeColumn("einvite_cards", "is_template");
  },
};