// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     await queryInterface.addColumn('Vendors', 'rating', {
//       type: Sequelize.FLOAT,
//       allowNull: false,
//       defaultValue: 0,
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     await queryInterface.removeColumn('Vendors', 'rating');
//   }
// };



// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     // Add vendor rating column
//     await queryInterface.addColumn('vendors', 'rating', {
//       type: Sequelize.FLOAT,
//       allowNull: false,
//       defaultValue: 0,
//       comment: 'Average vendor rating (0–5)',
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     // Remove vendor rating column
//     await queryInterface.removeColumn('vendors', 'rating');
//   }
// };


'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Check if the "vendors" table exists
    const tableExists = await queryInterface.sequelize
      .query(`SELECT to_regclass('public.vendors') AS table_name`)
      .then(res => res[0][0].table_name !== null);

    if (!tableExists) {
      console.warn('⚠️ Table "vendors" does not exist. Skipping adding "rating" column.');
      return;
    }

    // Add vendor rating column
    await queryInterface.addColumn('vendors', 'rating', {
      type: Sequelize.FLOAT,
      allowNull: false,
      defaultValue: 0,
      comment: 'Average vendor rating (0–5)',
    });

    console.log('✅ Column "rating" added to "vendors" table');
  },

  async down(queryInterface, Sequelize) {
    // Check if the "vendors" table exists
    const tableExists = await queryInterface.sequelize
      .query(`SELECT to_regclass('public.vendors') AS table_name`)
      .then(res => res[0][0].table_name !== null);

    if (!tableExists) {
      console.warn('⚠️ Table "vendors" does not exist. Skipping removing "rating" column.');
      return;
    }

    // Remove vendor rating column
    await queryInterface.removeColumn('vendors', 'rating');

    console.log('✅ Column "rating" removed from "vendors" table');
  }
};
