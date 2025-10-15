"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("request_pricings", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      // Foreign keys
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      vendorId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        // Initial reference (we'll alter it later)
        references: {
          model: "sub_vendors",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      // Request form fields
      firstName: { type: Sequelize.STRING, allowNull: false },
      lastName: { type: Sequelize.STRING, allowNull: false },
      email: { type: Sequelize.STRING, allowNull: false },
      phone: { type: Sequelize.STRING, allowNull: false },
      eventDate: { type: Sequelize.DATEONLY, allowNull: true },
      message: { type: Sequelize.TEXT, allowNull: true },

      // Quotation fields
      quote: { type: Sequelize.JSONB, allowNull: true },
      planType: {
        type: Sequelize.ENUM("free", "basic", "premium"),
        allowNull: false,
        defaultValue: "free",
      },

      // Status tracking
      status: {
        type: Sequelize.ENUM(
          "pending",
          "replied",
          "accepted",
          "plan_selected",
          "paid",
          "booked",
          "declined"
        ),
        allowNull: false,
        defaultValue: "pending",
      },

      // Payment tracking
      paymentStatus: {
        type: Sequelize.ENUM("pending", "success", "failed"),
        allowNull: false,
        defaultValue: "pending",
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },

      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });

    // Drop old vendorId foreign key if exists
    await queryInterface.sequelize.query(
      'ALTER TABLE "request_pricings" DROP CONSTRAINT IF EXISTS "request_pricings_vendorId_fkey";'
    );

    // Add new foreign key referencing "Vendors" table
    await queryInterface.sequelize.query(`
      ALTER TABLE "request_pricings"
      ADD CONSTRAINT "request_pricings_vendorId_fkey"
      FOREIGN KEY ("vendorId") REFERENCES "vendors"("id")
      ON UPDATE CASCADE
      ON DELETE CASCADE;
    `);
  },

  async down(queryInterface, Sequelize) {
    // Drop table first
    await queryInterface.dropTable("request_pricings");

    // Drop ENUMs after
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_request_pricings_paymentStatus";'
    );
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_request_pricings_status";'
    );
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_request_pricings_planType";'
    );
  },
};
