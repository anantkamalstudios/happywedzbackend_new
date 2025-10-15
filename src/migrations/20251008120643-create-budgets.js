"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("budgets", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users", // must match your users table name
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      vendor_type_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        comment: "Main Category (e.g. Photography)",
      },
      vendor_subcategory_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        comment: "Sub Category (e.g. Bridal Photography)",
      },
      estimated_budget: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },
      final_cost: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      paid_amount: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("budgets");
  },
};
