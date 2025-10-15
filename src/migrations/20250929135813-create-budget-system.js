"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    // Budgets Table
    await queryInterface.createTable("budgets", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "users", key: "id" },
        onDelete: "CASCADE",
      },
      estimated: { type: Sequelize.FLOAT, allowNull: true, defaultValue: 0 },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn("NOW") },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn("NOW") },
    });

    // Categories Table
    await queryInterface.createTable("categories", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      budget_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "budgets", key: "id" },
        onDelete: "CASCADE",
      },
      name: { type: Sequelize.STRING, allowNull: false },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn("NOW") },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn("NOW") },
    });

    // Subcategories Table
    await queryInterface.createTable("subcategories", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      category_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "categories", key: "id" },
        onDelete: "CASCADE",
      },
      name: { type: Sequelize.STRING, allowNull: false },
      estimated: { type: Sequelize.FLOAT, defaultValue: 0 },
      final: { type: Sequelize.FLOAT, defaultValue: 0 },
      paid: { type: Sequelize.FLOAT, defaultValue: 0 },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn("NOW") },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn("NOW") },
    });

    // Expenses Table
    await queryInterface.createTable("expenses", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      subcategory_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "subcategories", key: "id" },
        onDelete: "CASCADE",
      },
      description: { type: Sequelize.STRING },
      amount: { type: Sequelize.FLOAT, allowNull: false },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn("NOW") },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn("NOW") },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("expenses");
    await queryInterface.dropTable("subcategories");
    await queryInterface.dropTable("categories");
    await queryInterface.dropTable("budgets");
  },
};
