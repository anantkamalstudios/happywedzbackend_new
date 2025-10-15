'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.renameColumn('notifications', 'user_id', 'userId');
    await queryInterface.renameColumn('notifications', 'reference_id', 'referenceId');
    await queryInterface.renameColumn('notifications', 'read_status', 'readStatus');
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.renameColumn('notifications', 'userId', 'user_id');
    await queryInterface.renameColumn('notifications', 'referenceId', 'reference_id');
    await queryInterface.renameColumn('notifications', 'readStatus', 'read_status');
  }
};
