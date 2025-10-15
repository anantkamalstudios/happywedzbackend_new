// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     // Add the 'type' column to the existing notifications table
//     await queryInterface.addColumn('notifications', 'type', {
//       type: Sequelize.STRING,
//       allowNull: false,
//       defaultValue: 'info', // default for existing rows
//     });

//     console.log('✅ Column "type" added to notifications table');
//   },

//   async down(queryInterface, Sequelize) {
//     // Remove the 'type' column if rolling back
//     await queryInterface.removeColumn('notifications', 'type');
//     console.log('✅ Column "type" removed from notifications table');
//   },
// };



'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      const table = await queryInterface.describeTable('notifications');

      // Only add if column doesn't exist
      if (!table.type) {
        await queryInterface.addColumn('notifications', 'type', {
          type: Sequelize.STRING,
          allowNull: false,
          defaultValue: 'info',
        });
        console.log('✅ Column "type" added to notifications table');
      }
    } catch (err) {
      console.warn('⚠️ Skipping: "notifications" table does not exist yet.');
    }
  },

  async down(queryInterface, Sequelize) {
    try {
      const table = await queryInterface.describeTable('notifications');

      // Only remove if column exists
      if (table.type) {
        await queryInterface.removeColumn('notifications', 'type');
        console.log('✅ Column "type" removed from notifications table');
      }
    } catch (err) {
      console.warn('⚠️ Skipping rollback: "notifications" table does not exist.');
    }
  },
};
