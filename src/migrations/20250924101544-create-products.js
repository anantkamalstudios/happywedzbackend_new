'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('products', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      product_category: { type: Sequelize.ENUM('Makeup', 'JWELLERY'), allowNull: false },
      product_detailed_category_id: {
        type: Sequelize.INTEGER,
        references: { model: 'product_detailed_categories', key: 'id' },
        allowNull: false,
        onDelete: 'CASCADE'
      },
      product_name: { type: Sequelize.TEXT, allowNull: false },
      brand_name: { type: Sequelize.TEXT, allowNull: false },
      price: { type: Sequelize.DECIMAL(10, 2) },
      product_real_image: { type: Sequelize.BLOB, allowNull: false },
      product_real_image_type: { type: Sequelize.TEXT, allowNull: false },
      product_colors: { type: Sequelize.ARRAY(Sequelize.STRING(7)), allowNull: true },
      description: { type: Sequelize.TEXT },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
      updated_at: { type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('products');
  }
};
