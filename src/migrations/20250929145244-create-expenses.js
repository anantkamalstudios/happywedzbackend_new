"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("expenses", {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "users", key: "id" },
        onDelete: "CASCADE",
      },
      categoryId: { type: Sequelize.INTEGER, allowNull: false },      // from vendor-types API
      subcategoryId: { type: Sequelize.INTEGER, allowNull: false },  // from vendor-types API
      estimatedBudget: { type: Sequelize.FLOAT, defaultValue: 0 },
      finalCost: { type: Sequelize.FLOAT, defaultValue: 0 },
      paid: { type: Sequelize.FLOAT, defaultValue: 0 },
      createdAt: { type: Sequelize.DATE, defaultValue: Sequelize.NOW },
      updatedAt: { type: Sequelize.DATE, defaultValue: Sequelize.NOW },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("expenses");
  },
};
