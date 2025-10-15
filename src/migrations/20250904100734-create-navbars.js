'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('navbars', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false
      },
      url: {
        type: Sequelize.STRING,
        allowNull: false
      },
      type: {
        type: Sequelize.STRING,
        allowNull: false
      },
      is_deleted: {                     // ✅ matches model
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      created_at: {                     // ✅ underscored
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });

    // ✅ create indexes only if not exist
    await queryInterface.sequelize.query(
      `CREATE INDEX IF NOT EXISTS idx_navbars_type ON navbars(type);`
    );
    await queryInterface.sequelize.query(
      `CREATE INDEX IF NOT EXISTS idx_navbars_is_deleted ON navbars(is_deleted);`
    );
    await queryInterface.sequelize.query(
      `CREATE INDEX IF NOT EXISTS idx_navbars_url ON navbars(url);`
    );
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`DROP INDEX IF EXISTS idx_navbars_type;`);
    await queryInterface.sequelize.query(`DROP INDEX IF EXISTS idx_navbars_is_deleted;`);
    await queryInterface.sequelize.query(`DROP INDEX IF EXISTS idx_navbars_url;`);
    await queryInterface.dropTable('navbars');
  }
};
