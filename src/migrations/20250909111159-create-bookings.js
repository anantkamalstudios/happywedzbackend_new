"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Bookings", {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      requestId: { type: Sequelize.INTEGER },
      userId: { type: Sequelize.INTEGER },
      vendorId: { type: Sequelize.INTEGER },
      plan: { type: Sequelize.JSONB },
      paymentStatus: { type: Sequelize.ENUM("pending", "paid"), defaultValue: "pending" },
      bookingStatus: { type: Sequelize.ENUM("confirmed", "cancelled"), defaultValue: "confirmed" },
      createdAt: { type: Sequelize.DATE, defaultValue: Sequelize.NOW },
      updatedAt: { type: Sequelize.DATE, defaultValue: Sequelize.NOW }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Bookings");
  }
};
