
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('quotations', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      // Reference to request_pricings table
      requestId: {
        type: Sequelize.INTEGER,
        references: { model: 'request_pricings', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },

      // Reference to users table
      userId: {
        type: Sequelize.INTEGER,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },

      // Reference to vendors table
      vendorId: {
        type: Sequelize.INTEGER,
        references: { model: 'Vendors', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },

      venueId: {
        type: Sequelize.INTEGER,
        allowNull: true
      },

      // Quotation details
      items: {
        type: Sequelize.JSONB,
        allowNull: false
      },
      total: {
        type: Sequelize.DECIMAL,
        allowNull: false
      },

      // Status enum
      status: {
        type: Sequelize.ENUM('sent', 'accepted', 'rejected'),
        defaultValue: 'sent'
      },

      createdAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('NOW()')
      },
      updatedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('NOW()')
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('quotations');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_quotations_status";'); // remove enum type
  }
};

