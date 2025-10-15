"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("blogdtails", "shortDescription", {
      type: Sequelize.TEXT,
      allowNull: true
    });

    await queryInterface.addColumn("blogdtails", "fullDescription", {
      type: Sequelize.TEXT,
      allowNull: true
    });

    // images column may already exist; if not create it
    const table = await queryInterface.describeTable("blogdtails");
    if (!table.images) {
      await queryInterface.addColumn("blogdtails", "images", {
        type: Sequelize.TEXT,
        allowNull: true
      });
    }
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn("blogdtails", "shortDescription");
    await queryInterface.removeColumn("blogdtails", "fullDescription");
    // don't remove images if other code depends on it — optional
  }
};
