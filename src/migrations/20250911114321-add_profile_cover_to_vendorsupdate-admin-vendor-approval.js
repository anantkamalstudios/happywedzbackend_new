// 'use strict';

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     // Only add status if it does not exist
//     const tableDesc = await queryInterface.describeTable('Vendors');

//     if (!tableDesc.status) {
//       await queryInterface.addColumn('Vendors', 'status', {
//         type: Sequelize.ENUM("pending", "approved", "rejected", "on-hold"),
//         defaultValue: "pending"
//       });
//     }

//     if (!tableDesc.approvedByAdminId) {
//       await queryInterface.addColumn('Vendors', 'approvedByAdminId', { type: Sequelize.INTEGER, allowNull: true });
//     }

//     // Admin columns
//     const adminDesc = await queryInterface.describeTable('Admins');
//     if (!adminDesc.otp) await queryInterface.addColumn('Admins', 'otp', { type: Sequelize.STRING, allowNull: true });
//     if (!adminDesc.otpExpire) await queryInterface.addColumn('Admins', 'otpExpire', { type: Sequelize.DATE, allowNull: true });
//     if (!adminDesc.googleId) await queryInterface.addColumn('Admins', 'googleId', { type: Sequelize.STRING, unique: true, allowNull: true });
//   },

//   async down(queryInterface) {
//     // Optional: remove columns
//     const tableDesc = await queryInterface.describeTable('Vendors');
//     if (tableDesc.status) await queryInterface.removeColumn('Vendors', 'status');
//     if (tableDesc.approvedByAdminId) await queryInterface.removeColumn('Vendors', 'approvedByAdminId');

//     const adminDesc = await queryInterface.describeTable('Admins');
//     if (adminDesc.otp) await queryInterface.removeColumn('Admins', 'otp');
//     if (adminDesc.otpExpire) await queryInterface.removeColumn('Admins', 'otpExpire');
//     if (adminDesc.googleId) await queryInterface.removeColumn('Admins', 'googleId');
//   }
// };




'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      // Vendors table
      const vendorDesc = await queryInterface.describeTable('vendors');

      if (!vendorDesc.status) {
        await queryInterface.addColumn('vendors', 'status', {
          type: Sequelize.ENUM('pending', 'approved', 'rejected', 'on-hold'),
          allowNull: false,
          defaultValue: 'pending',
          comment: 'Vendor account approval status',
        });
      }

      if (!vendorDesc.approvedByAdminId) {
        await queryInterface.addColumn('vendors', 'approvedByAdminId', {
          type: Sequelize.INTEGER,
          allowNull: true,
          comment: 'Admin who approved the vendor',
        });
      }

      // admins table
      const adminDesc = await queryInterface.describeTable('admins');

      if (!adminDesc.otp) {
        await queryInterface.addColumn('admins', 'otp', {
          type: Sequelize.STRING,
          allowNull: true,
          comment: 'One-time password for admin login',
        });
      }

      if (!adminDesc.otpExpire) {
        await queryInterface.addColumn('admins', 'otpExpire', {
          type: Sequelize.DATE,
          allowNull: true,
          comment: 'OTP expiration timestamp',
        });
      }

      if (!adminDesc.googleId) {
        await queryInterface.addColumn('admins', 'googleId', {
          type: Sequelize.STRING,
          allowNull: true,
          unique: true,
          comment: 'Google OAuth ID for login',
        });
      }
    } catch (err) {
      console.warn('⚠️ Skipping migration: one of the tables may not exist.', err.message);
    }
  },

  async down(queryInterface) {
    try {
      const vendorDesc = await queryInterface.describeTable('vendors');
      if (vendorDesc.status) await queryInterface.removeColumn('vendors', 'status');
      if (vendorDesc.approvedByAdminId) await queryInterface.removeColumn('vendors', 'approvedByAdminId');

      const adminDesc = await queryInterface.describeTable('admins');
      if (adminDesc.otp) await queryInterface.removeColumn('admins', 'otp');
      if (adminDesc.otpExpire) await queryInterface.removeColumn('admins', 'otpExpire');
      if (adminDesc.googleId) await queryInterface.removeColumn('admins', 'googleId');
    } catch (err) {
      console.warn('⚠️ Skipping rollback: one of the tables may not exist.', err.message);
    }
  },
};
