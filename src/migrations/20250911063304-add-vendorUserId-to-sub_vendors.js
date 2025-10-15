// "use strict";

// module.exports = {
//   async up(queryInterface, Sequelize) {
//     await queryInterface.addColumn("sub_vendors", "vendor_user_id", {
//       type: Sequelize.INTEGER,
//       allowNull: true,
//       references: {
//         model: "Vendor",
//         key: "id",
//       },
//       onUpdate: "CASCADE",
//       onDelete: "SET NULL",
//     });

//     await queryInterface.addIndex("sub_vendors", ["vendor_user_id"], {
//       name: "idx_sub_vendors_vendor_user_id",
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     await queryInterface.removeIndex("sub_vendors", "idx_sub_vendors_vendor_user_id");
//     await queryInterface.removeColumn("sub_vendors", "vendor_user_id");
//   },
// };


"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("sub_vendors", "vendor_user_id", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "Vendors", // 👈 match case from createTable
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    });

    await queryInterface.addIndex("sub_vendors", ["vendor_user_id"], {
      name: "idx_sub_vendors_vendor_user_id",
    });
  },

  async down(queryInterface) {
    await queryInterface.removeIndex("sub_vendors", "idx_sub_vendors_vendor_user_id");
    await queryInterface.removeColumn("sub_vendors", "vendor_user_id");
  },
};
