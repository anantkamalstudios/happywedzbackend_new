// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     await queryInterface.addColumn('Vendors', 'profileImage', {
//       type: Sequelize.STRING,
//       allowNull: true,
//     });
//     await queryInterface.addColumn('Vendors', 'coverImage', {
//       type: Sequelize.STRING,
//       allowNull: true,
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     await queryInterface.removeColumn('Vendors', 'profileImage');
//     await queryInterface.removeColumn('Vendors', 'coverImage');
//   }
// };



// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     // Add profile image column
//     await queryInterface.addColumn('vendors', 'profileImage', {
//       type: Sequelize.STRING,
//       allowNull: true,
//       comment: 'Path or URL to vendor profile image',
//     });

//     // Add cover image column
//     await queryInterface.addColumn('vendors', 'coverImage', {
//       type: Sequelize.STRING,
//       allowNull: true,
//       comment: 'Path or URL to vendor cover image',
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     // Remove cover image column first (reverse order)
//     await queryInterface.removeColumn('vendors', 'coverImage');

//     // Remove profile image column
//     await queryInterface.removeColumn('vendors', 'profileImage');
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
      console.warn('⚠️ Table "vendors" does not exist. Skipping column additions.');
      return;
    }

    // Add profile image column
    await queryInterface.addColumn('vendors', 'profileImage', {
      type: Sequelize.STRING,
      allowNull: true,
      comment: 'Path or URL to vendor profile image',
    });

    // Add cover image column
    await queryInterface.addColumn('vendors', 'coverImage', {
      type: Sequelize.STRING,
      allowNull: true,
      comment: 'Path or URL to vendor cover image',
    });

    console.log('✅ Columns "profileImage" and "coverImage" added to "vendors" table');
  },

  async down(queryInterface, Sequelize) {
    // Check if the "vendors" table exists
    const tableExists = await queryInterface.sequelize
      .query(`SELECT to_regclass('public.vendors') AS table_name`)
      .then(res => res[0][0].table_name !== null);

    if (!tableExists) {
      console.warn('⚠️ Table "vendors" does not exist. Skipping rollback.');
      return;
    }

    // Remove cover image column first
    await queryInterface.removeColumn('vendors', 'coverImage');

    // Remove profile image column
    await queryInterface.removeColumn('vendors', 'profileImage');

    console.log('✅ Columns "profileImage" and "coverImage" removed from "vendors" table');
  }
};
