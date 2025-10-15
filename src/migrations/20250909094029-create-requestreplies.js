"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("RequestReplies", {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      requestId: { type: Sequelize.INTEGER },
      senderId: { type: Sequelize.INTEGER },
      type: { type: Sequelize.ENUM("message", "quotation"), defaultValue: "message" },
      message: { type: Sequelize.TEXT },
      quotation: { type: Sequelize.JSONB },
      createdAt: { type: Sequelize.DATE, defaultValue: Sequelize.NOW },
      updatedAt: { type: Sequelize.DATE, defaultValue: Sequelize.NOW }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("RequestReplies");
  }
};
