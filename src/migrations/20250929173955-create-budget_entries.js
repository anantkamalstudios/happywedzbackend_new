"use strict";
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("budget_entries", {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },

      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "users", key: "id" }, // 🔑 Token-based user
        onDelete: "CASCADE",
      },

      vendor_type_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "vendor_types", key: "id" },
        onDelete: "CASCADE",
      },

      vendor_subcategory_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "vendor_subcategories", key: "id" },
        onDelete: "CASCADE",
      },

      estimated_budget: { type: Sequelize.FLOAT, defaultValue: 0 },
      final_cost: { type: Sequelize.FLOAT, defaultValue: 0 },
      paid_amount: { type: Sequelize.FLOAT, defaultValue: 0 },

      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.NOW },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("budget_entries");
  },
};
