// 'use strict';

// /**
//  * Migration: Create Vendors table with full fields for auth & profile management.
//  * Includes:
//  *  - Basic vendor info
//  *  - OTP login support
//  *  - Password reset tokens
//  *  - Verification & status fields
//  *  - Timestamps
//  */

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     await queryInterface.createTable('Vendors', {
//       // Primary Key
//       id: {
//         type: Sequelize.INTEGER,
//         autoIncrement: true,
//         primaryKey: true,
//         allowNull: false,
//       },

//       // Business info
//       businessName: {
//         type: Sequelize.STRING,
//         allowNull: false,
//       },
//       businessType: {
//         type: Sequelize.STRING,
//         allowNull: false,
//       },
//       description: {
//         type: Sequelize.TEXT,
//         allowNull: false,
//       },

//       // Owner info
//       firstName: {
//         type: Sequelize.STRING,
//         allowNull: false,
//       },
//       lastName: {
//         type: Sequelize.STRING,
//         allowNull: false,
//       },

//       // Contact info
//       email: {
//         type: Sequelize.STRING,
//         allowNull: false,
//         unique: true,
//       },
//       phone: {
//         type: Sequelize.STRING,
//         allowNull: true,
//       },
//       address: {
//         type: Sequelize.STRING,
//         allowNull: true,
//       },
//       city: {
//         type: Sequelize.STRING,
//         allowNull: true,
//       },
//       state: {
//         type: Sequelize.STRING,
//         allowNull: true,
//       },
//       zip: {
//         type: Sequelize.STRING,
//         allowNull: true,
//       },

//       // Services & pricing
//       services: {
//         type: Sequelize.ARRAY(Sequelize.STRING), // List of services provided
//         allowNull: true,
//       },
//       priceRange: {
//         type: Sequelize.STRING,
//         allowNull: true,
//       },
//       website: {
//         type: Sequelize.STRING,
//         allowNull: true,
//       },

//       // Login info
//       username: {
//         type: Sequelize.STRING,
//         allowNull: false,
//         unique: true,
//       },
//       password: {
//         type: Sequelize.STRING,
//         allowNull: false,
//       },

//       // 🔹 OTP Login
//       otp: {
//         type: Sequelize.STRING,
//         allowNull: true,
//         comment: 'One-Time Password for login verification',
//       },
//       otpExpiresAt: {
//         type: Sequelize.DATE,
//         allowNull: true,
//         comment: 'Expiration timestamp for OTP',
//       },

//       // 🔹 Reset Password
//       resetPasswordToken: {
//         type: Sequelize.STRING,
//         allowNull: true,
//         comment: 'Token used for password reset',
//       },
//       resetPasswordExpires: {
//         type: Sequelize.DATE,
//         allowNull: true,
//         comment: 'Expiration timestamp for reset token',
//       },

//       // 🔹 Verification & Status
//       isVerified: {
//         type: Sequelize.BOOLEAN,
//         defaultValue: false,
//         comment: 'Flag if vendor account is verified',
//       },
//       status: {
//         type: Sequelize.ENUM('pending', 'approved', 'rejected', 'on-hold'),
//         allowNull: false,
//         defaultValue: 'pending',
//         comment: 'Vendor status: pending, approved, rejected, on-hold',
//       },

//       // Timestamps
//       createdAt: {
//         allowNull: false,
//         type: Sequelize.DATE,
//         defaultValue: Sequelize.literal('NOW()'),
//       },
//       updatedAt: {
//         allowNull: false,
//         type: Sequelize.DATE,
//         defaultValue: Sequelize.literal('NOW()'),
//       },
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     // Drop Vendors table
//     await queryInterface.dropTable('Vendors');
//   },
// };




'use strict';

/**
 * Migration: Create Vendors table with full fields for auth & profile management.
 * Includes:
 *  - Basic vendor info
 *  - OTP login support
 *  - Password reset tokens
 *  - Verification & status fields
 *  - Timestamps
 */

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('vendors', {
      // Primary Key
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },

      // Business info
      businessName: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      businessType: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false,
      },

      // Owner info
      firstName: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      lastName: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      // Contact info
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      phone: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      address: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      city: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      state: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      zip: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      // Services & pricing
      services: {
        type: Sequelize.JSON, // Safer than ARRAY, works with MySQL & PostgreSQL
        allowNull: true,
        comment: 'List of services provided',
      },
      priceRange: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      website: {
        type: Sequelize.STRING,
        allowNull: true,
      },

      // Login info
      username: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      // OTP Login
      otp: {
        type: Sequelize.STRING,
        allowNull: true,
        comment: 'One-Time Password for login verification',
      },
      otpExpiresAt: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'Expiration timestamp for OTP',
      },

      // Reset Password
      resetPasswordToken: {
        type: Sequelize.STRING,
        allowNull: true,
        comment: 'Token used for password reset',
      },
      resetPasswordExpires: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'Expiration timestamp for reset token',
      },

      // Verification & Status
      isVerified: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        comment: 'Flag if vendor account is verified',
      },
      status: {
        type: Sequelize.ENUM('pending', 'approved', 'rejected', 'on-hold'),
        allowNull: false,
        defaultValue: 'pending',
        comment: 'Vendor status',
      },

      // Timestamps
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('vendors');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_Vendors_status";'); // cleanup ENUM (Postgres only)
  },
};
