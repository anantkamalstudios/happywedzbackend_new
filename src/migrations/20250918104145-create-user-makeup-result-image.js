"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("user_makeup_result_image", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users", // must match your users table
          key: "id",
        },
        onDelete: "CASCADE",
      },
      result_image_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "user_images", // must match your user_images table
          key: "id",
        },
        onDelete: "CASCADE",
      },
      result_product_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "products", // must match your products table
          key: "id",
        },
        onDelete: "CASCADE",
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("user_makeup_result_image");
  },
};
