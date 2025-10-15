// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     // Add is_verified
//     await queryInterface.addColumn('users', 'is_verified', {
//       type: Sequelize.BOOLEAN,
//       defaultValue: false
//     });

//     // Add status
//     await queryInterface.addColumn('users', 'status', {
//       type: Sequelize.ENUM('active', 'pending', 'banned'),
//       defaultValue: 'pending'
//     });

//     // Add profile_image
//     await queryInterface.addColumn('users', 'profile_image', {
//       type: Sequelize.STRING,
//       allowNull: true
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     await queryInterface.removeColumn('users', 'is_verified');
//     await queryInterface.removeColumn('users', 'status');
//     await queryInterface.removeColumn('users', 'profile_image');
//   }
// };



'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable('users');

    // Add is_verified if not exists
    if (!table.is_verified) {
      await queryInterface.addColumn('users', 'is_verified', {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      });
    }

    // Add status if not exists
    if (!table.status) {
      await queryInterface.addColumn('users', 'status', {
        type: Sequelize.ENUM('active', 'pending', 'banned'),
        defaultValue: 'pending',
      });
    }

    // Add profile_image if not exists
    if (!table.profile_image) {
      await queryInterface.addColumn('users', 'profile_image', {
        type: Sequelize.STRING,
        allowNull: true,
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable('users');

    if (table.is_verified) {
      await queryInterface.removeColumn('users', 'is_verified');
    }

    if (table.status) {
      await queryInterface.removeColumn('users', 'status');
      // Drop ENUM type manually if needed (Postgres only)
      if (queryInterface.sequelize.options.dialect === 'postgres') {
        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_users_status";');
      }
    }

    if (table.profile_image) {
      await queryInterface.removeColumn('users', 'profile_image');
    }
  },
};
