// 'use strict';

// module.exports = {
//   up: async (queryInterface, Sequelize) => {
//     await queryInterface.createTable('Admins', {
//       id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
//       name: { type: Sequelize.STRING, allowNull: false },
//       email: { type: Sequelize.STRING, allowNull: false, unique: true },
//       password: { type: Sequelize.STRING, allowNull: false },
//       role: { type: Sequelize.ENUM("admin"), defaultValue: "admin" },
//       status: { type: Sequelize.ENUM("active", "banned"), defaultValue: "active" },
//       otp: { type: Sequelize.STRING, allowNull: true },
//       otpExpiresAt: { type: Sequelize.DATE, allowNull: true },
//       googleId: { type: Sequelize.STRING, allowNull: true },
//       createdAt: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
//       updatedAt: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') }
//     });
//   },

//   down: async (queryInterface, Sequelize) => {
//     await queryInterface.dropTable('Admins');
//     await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_Admins_role";');
//     await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_Admins_status";');
//   }
// };




"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("admins", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      role: {
        type: Sequelize.ENUM("admin"),
        defaultValue: "admin",
      },
      status: {
        type: Sequelize.ENUM("active", "banned"),
        defaultValue: "active",
      },
      otp: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      otpExpiresAt: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      googleId: {
        type: Sequelize.STRING,
        allowNull: true,
        unique: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("admins");

    // Drop ENUM types created by Sequelize for Postgres
    if (queryInterface.sequelize.options.dialect === "postgres") {
      await queryInterface.sequelize.query(
        'DROP TYPE IF EXISTS "enum_admins_role";'
      );
      await queryInterface.sequelize.query(
        'DROP TYPE IF EXISTS "enum_admins_status";'
      );
    }
  },
};
