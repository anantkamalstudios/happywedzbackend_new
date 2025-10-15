"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Messages", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      requestId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "request_pricings",   // 🟢 tuza lead table
          key: "id",
        },
        onDelete: "CASCADE",
      },

      senderId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",   // 🟢 tuza Users table
          key: "id",
        },
        onDelete: "CASCADE",
      },

      receiverId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",   // 🟢 Users table madhun
          key: "id",
        },
        onDelete: "CASCADE",
      },

      message: {
        type: Sequelize.TEXT,
        allowNull: false,
      },

      read: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },

      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("NOW()"),
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("NOW()"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Messages");
  },
};
