// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     // Get current table structure
//     const table = await queryInterface.describeTable('notifications');

//     // Add 'type' column if missing
//     if (!table.type) {
//       await queryInterface.addColumn('notifications', 'type', {
//         type: Sequelize.STRING,
//         allowNull: false,
//         defaultValue: 'info', // default value for existing rows
//       });
//       console.log('✅ Column "type" added');
//     }

//     // Add 'payload' column if missing
//     if (!table.payload) {
//       await queryInterface.addColumn('notifications', 'payload', {
//         type: Sequelize.JSON,
//         allowNull: true,
//       });
//       console.log('✅ Column "payload" added');
//     }

//     // Ensure 'read' column has default false
//     if (table.read && table.read.defaultValue === null) {
//       await queryInterface.changeColumn('notifications', 'read', {
//         type: Sequelize.BOOLEAN,
//         defaultValue: false,
//       });
//       console.log('✅ Column "read" default set to false');
//     }
//   },

//   async down(queryInterface, Sequelize) {
//     const table = await queryInterface.describeTable('notifications');

//     if (table.payload) {
//       await queryInterface.removeColumn('notifications', 'payload');
//       console.log('✅ Column "payload" removed');
//     }

//     if (table.type) {
//       await queryInterface.removeColumn('notifications', 'type');
//       console.log('✅ Column "type" removed');
//     }
//   },
// };



'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    let table;
    try {
      table = await queryInterface.describeTable('notifications');
    } catch (error) {
      console.warn('⚠️ Table "notifications" does not exist yet. Skipping migration.');
      return;
    }

    if (!table.type) {
      await queryInterface.addColumn('notifications', 'type', {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'info',
      });
      console.log('✅ Column "type" added');
    }

    if (!table.payload) {
      await queryInterface.addColumn('notifications', 'payload', {
        type: Sequelize.JSON,
        allowNull: true,
      });
      console.log('✅ Column "payload" added');
    }

    if (table.read && table.read.defaultValue === null) {
      await queryInterface.changeColumn('notifications', 'read', {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      });
      console.log('✅ Column "read" default set to false');
    }
  },

  async down(queryInterface, Sequelize) {
    let table;
    try {
      table = await queryInterface.describeTable('notifications');
    } catch (error) {
      console.warn('⚠️ Table "notifications" does not exist. Skipping rollback.');
      return;
    }

    if (table.payload) {
      await queryInterface.removeColumn('notifications', 'payload');
      console.log('✅ Column "payload" removed');
    }

    if (table.type) {
      await queryInterface.removeColumn('notifications', 'type');
      console.log('✅ Column "type" removed');
    }
  },
};
