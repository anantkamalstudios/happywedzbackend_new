// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     await queryInterface.addColumn('admins', 'is_verified', {
//       type: Sequelize.BOOLEAN,
//       defaultValue: true
//     });

//     await queryInterface.addColumn('admins', 'status', {
//       type: Sequelize.ENUM('active', 'pending', 'banned'),
//       defaultValue: 'active'
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     await queryInterface.removeColumn('admins', 'is_verified');
//     await queryInterface.removeColumn('admins', 'status');
//   }
// };



'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const tableExists = await queryInterface.sequelize.query(
      `SELECT to_regclass('public.admins') as table;`
    );

    if (tableExists[0][0].table) {
      const tableDesc = await queryInterface.describeTable('admins');

      if (!tableDesc.is_verified) {
        await queryInterface.addColumn('admins', 'is_verified', {
          type: Sequelize.BOOLEAN,
          defaultValue: true,
        });
      }

      if (!tableDesc.status) {
        await queryInterface.addColumn('admins', 'status', {
          type: Sequelize.ENUM('active', 'pending', 'banned'),
          defaultValue: 'active',
        });
      }
    } else {
      console.warn('⚠️ Table "admins" does not exist. Skipping column additions.');
    }
  },

  async down(queryInterface, Sequelize) {
    const tableExists = await queryInterface.sequelize.query(
      `SELECT to_regclass('public.admins') as table;`
    );

    if (tableExists[0][0].table) {
      const tableDesc = await queryInterface.describeTable('admins');

      if (tableDesc.is_verified) {
        await queryInterface.removeColumn('admins', 'is_verified');
      }

      if (tableDesc.status) {
        await queryInterface.removeColumn('admins', 'status');
        // Cleanup ENUM in Postgres
        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_admins_status";');
      }
    }
  }
};
