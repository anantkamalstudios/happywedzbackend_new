"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("vendor_subcategory_data", {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      vendor_id: { type: Sequelize.INTEGER, allowNull: false },
      vendor_subcategory_id: { type: Sequelize.INTEGER, allowNull: false },
      attributes: { type: Sequelize.JSONB, allowNull: false },
      media: { type: Sequelize.JSONB, allowNull: true },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal("NOW()") },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.literal("NOW()") },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("vendor_subcategory_data");
  },
};