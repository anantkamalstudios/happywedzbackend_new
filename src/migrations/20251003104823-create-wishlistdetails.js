"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("wishlistdetails", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },

      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "users", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      vendor_subcategory_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "vendor_subcategory_data", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      note: { type: Sequelize.STRING(255) },
      pricing: { type: Sequelize.STRING(50) },

      status: {
        type: Sequelize.ENUM("Evaluating", "Contacted", "Booked", "Rejected"),
        defaultValue: "Evaluating",
      },

      rating: { type: Sequelize.INTEGER, defaultValue: 0 },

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
    await queryInterface.dropTable("wishlistdetails");
  },
};
