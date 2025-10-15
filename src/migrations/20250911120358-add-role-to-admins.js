// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     await queryInterface.addColumn('admins', 'role', {
//       type: Sequelize.ENUM('admin'),
//       defaultValue: 'admin',
//       allowNull: false
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     await queryInterface.removeColumn('admins', 'role');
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
      console.warn('⚠️ Table "admins" does not exist. Skipping adding "role" column.');
      return;
    }

    // Add role column
    await queryInterface.addColumn('admins', 'role', {
      type: Sequelize.ENUM('admin'),
      defaultValue: 'admin',
      allowNull: false
    });

    console.log('✅ Column "role" added to "admins" table');
  },

  async down(queryInterface, Sequelize) {
    // Check if the "admins" table exists
    const tableExists = await queryInterface.sequelize
      .query(`SELECT to_regclass('public.admins') AS table_name`)
      .then(res => res[0][0].table_name !== null);

    if (!tableExists) {
      console.warn('⚠️ Table "admins" does not exist. Skipping removing "role" column.');
      return;
    }

    // Remove role column
    await queryInterface.removeColumn('admins', 'role');

    console.log('✅ Column "role" removed from "admins" table');
  }
};
