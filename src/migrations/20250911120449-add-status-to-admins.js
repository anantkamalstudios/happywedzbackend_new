// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     await queryInterface.addColumn('admins', 'status', {
//       type: Sequelize.ENUM('active', 'banned'),
//       defaultValue: 'active',
//       allowNull: false
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     await queryInterface.removeColumn('admins', 'status');
//   }
// };
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Check if the "admins" table exists
    const tableExists = await queryInterface.sequelize
      .query(`SELECT to_regclass('public.admins') AS table_name`)
      .then(res => res[0][0].table_name !== null);

    if (!tableExists) {
      console.warn('⚠️ Table "admins" does not exist. Skipping adding "status" column.');
      return;
    }

    // Add status column
    await queryInterface.addColumn('admins', 'status', {
      type: Sequelize.ENUM('active', 'banned'),
      defaultValue: 'active',
      allowNull: false
    });

    console.log('✅ Column "status" added to "admins" table');
  },

  async down(queryInterface, Sequelize) {
    // Check if the "admins" table exists
    const tableExists = await queryInterface.sequelize
      .query(`SELECT to_regclass('public.admins') AS table_name`)
      .then(res => res[0][0].table_name !== null);

    if (!tableExists) {
      console.warn('⚠️ Table "admins" does not exist. Skipping removing "status" column.');
      return;
    }

    // Remove status column
    await queryInterface.removeColumn('admins', 'status');

    console.log('✅ Column "status" removed from "admins" table');
  }
};
