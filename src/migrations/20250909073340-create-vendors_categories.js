// 'use strict';

// /** @type {import('sequelize-cli').Migration} */
// module.exports = {
//   async up(queryInterface, Sequelize) {
//     // 1️⃣ Create vendors_categories table
//     await queryInterface.createTable("vendors_categories", {
//       id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
//       section: { type: Sequelize.ENUM("hero", "vendors"), allowNull: false },
//       image: { type: Sequelize.STRING, allowNull: true },
//       category: { type: Sequelize.STRING, allowNull: true },
//       created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
//       updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
//     });

//     // 2️⃣ Safe indexes for vendors_categories
//     await queryInterface.sequelize.query(`
//       CREATE UNIQUE INDEX IF NOT EXISTS vendors_categories_single_hero_idx
//       ON vendors_categories ((section))
//       WHERE section = 'hero';
//     `);

//     await queryInterface.sequelize.query(`
//       DO $$
//       BEGIN
//         IF NOT EXISTS (
//           SELECT 1
//           FROM pg_class c
//           JOIN pg_namespace n ON n.oid = c.relnamespace
//           WHERE c.relname = 'vendors_categories_category_unique_for_vendors'
//         ) THEN
//           CREATE UNIQUE INDEX vendors_categories_category_unique_for_vendors
//           ON vendors_categories(category)
//           WHERE section = 'vendors';
//         END IF;
//       END
//       $$;
//     `);

//     // 3️⃣ Add vendors_category_id to sub_vendors table
//     // Ensure sub_vendors table exists before running this
//     await queryInterface.addColumn("sub_vendors", "vendors_category_id", {
//       type: Sequelize.INTEGER,
//       allowNull: true,
//       references: {
//         model: "vendors_categories",
//         key: "id",
//       },
//       onUpdate: "CASCADE",
//       onDelete: "SET NULL",
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     // 1️⃣ Remove foreign key column from sub_vendors
//     await queryInterface.removeColumn("sub_vendors", "vendors_category_id");

//     // 2️⃣ Drop indexes
//     await queryInterface.sequelize.query(`
//       DROP INDEX IF EXISTS vendors_categories_single_hero_idx;
//     `);
//     await queryInterface.sequelize.query(`
//       DROP INDEX IF EXISTS vendors_categories_category_unique_for_vendors;
//     `);

//     // 3️⃣ Drop vendors_categories table
//     await queryInterface.dropTable("vendors_categories");
//   },
// };





'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 1️⃣ Create vendors_categories table
    await queryInterface.createTable("vendors_categories", {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      section: { type: Sequelize.ENUM("hero", "vendors"), allowNull: false },
      image: { type: Sequelize.STRING, allowNull: true },
      category: { type: Sequelize.STRING, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
    });

    // 2️⃣ Safe indexes for vendors_categories
    await queryInterface.sequelize.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS vendors_categories_single_hero_idx
      ON vendors_categories ((section))
      WHERE section = 'hero';
    `);

    await queryInterface.sequelize.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_class c
          JOIN pg_namespace n ON n.oid = c.relnamespace
          WHERE c.relname = 'vendors_categories_category_unique_for_vendors'
        ) THEN
          CREATE UNIQUE INDEX vendors_categories_category_unique_for_vendors
          ON vendors_categories(category)
          WHERE section = 'vendors';
        END IF;
      END
      $$;
    `);

    // 3️⃣ Add vendors_category_id to sub_vendors table if not already added
    const tableDesc = await queryInterface.describeTable('sub_vendors');
    if (!tableDesc.vendors_category_id) {
      await queryInterface.addColumn("sub_vendors", "vendors_category_id", {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: "vendors_categories",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      });
    } else {
      console.warn('⚠️ Column "vendors_category_id" already exists in "sub_vendors". Skipping...');
    }
  },

  async down(queryInterface, Sequelize) {
    // 1️⃣ Remove foreign key column from sub_vendors
    const tableDesc = await queryInterface.describeTable('sub_vendors');
    if (tableDesc.vendors_category_id) {
      await queryInterface.removeColumn("sub_vendors", "vendors_category_id");
    }

    // 2️⃣ Drop indexes
    await queryInterface.sequelize.query(`
      DROP INDEX IF EXISTS vendors_categories_single_hero_idx;
    `);
    await queryInterface.sequelize.query(`
      DROP INDEX IF EXISTS vendors_categories_category_unique_for_vendors;
    `);

    // 3️⃣ Drop vendors_categories table
    await queryInterface.dropTable("vendors_categories");
  },
};
