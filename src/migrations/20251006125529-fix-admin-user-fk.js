"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    // 1️⃣ Remove old wrong constraint (pointing to lowercase 'roles')
    await queryInterface.removeConstraint("admin_users", "admin_users_role_id_fkey").catch(() => {});

    // 2️⃣ Add new correct constraint referencing "Roles"
    await queryInterface.addConstraint("admin_users", {
      fields: ["role_id"],
      type: "foreign key",
      name: "admin_users_role_id_fkey",
      references: {
        table: "Roles", // ✅ Capital R correct
        field: "id",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
  },

  async down(queryInterface, Sequelize) {
    // Revert if needed
    await queryInterface.removeConstraint("admin_users", "admin_users_role_id_fkey").catch(() => {});
    await queryInterface.addConstraint("admin_users", {
      fields: ["role_id"],
      type: "foreign key",
      name: "admin_users_role_id_fkey",
      references: {
        table: "roles", // old lowercase
        field: "id",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
  },
};
