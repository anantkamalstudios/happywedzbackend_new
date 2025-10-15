"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("faqanswers", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      vendor_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "vendors", // your Vendors table
          key: "id",
        },
        onDelete: "CASCADE",
      },
      vendor_type_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "vendor_types", // correct snake_case table name
          key: "id",
        },
        onDelete: "CASCADE",
      },
      faq_question_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      answer: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("NOW"),
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn("NOW"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("faqanswers");
  },
};