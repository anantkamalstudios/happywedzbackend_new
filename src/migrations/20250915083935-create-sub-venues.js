// "use strict";

// /** @type {import('sequelize-cli').Migration} */
// module.exports = {
//   async up(queryInterface, Sequelize) {
//     await queryInterface.createTable("sub_venues", {
//       id: {
//         type: Sequelize.INTEGER,
//         primaryKey: true,
//         autoIncrement: true,
//       },
//       venues_category_id: {
//         type: Sequelize.INTEGER,
//         allowNull: true,
//         references: { model: "venues_categories", key: "id" },
//         onUpdate: "CASCADE",
//         onDelete: "SET NULL",
//       },
//       status: {
//         type: Sequelize.STRING,
//         allowNull: false,
//         defaultValue: "draft",
//       },
//       venue_type: {
//         type: Sequelize.STRING,
//         allowNull: false,
//         defaultValue: "venue",
//       },
//       name: { type: Sequelize.STRING, allowNull: false },
//       slug: { type: Sequelize.STRING, allowNull: false, unique: true },
//       tagline: { type: Sequelize.STRING, allowNull: false },
//       subtitle: { type: Sequelize.STRING, allowNull: false },
//       description: { type: Sequelize.TEXT, allowNull: false },

//       rating: { type: Sequelize.DECIMAL(2, 1), allowNull: false },
//       reviews_count: {
//         type: Sequelize.INTEGER,
//         allowNull: false,
//         defaultValue: 0,
//       },
//       badges: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },

//       media: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },
//       contact: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },
//       location: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },

//       starting_price: { type: Sequelize.DECIMAL(12, 2), allowNull: false },
//       price_unit: { type: Sequelize.STRING, allowNull: false },
//       price_range: {
//         type: Sequelize.JSONB,
//         allowNull: false,
//         defaultValue: {},
//       },
//       currency: {
//         type: Sequelize.STRING,
//         allowNull: false,
//         defaultValue: "INR",
//       },
//       deals: { type: Sequelize.JSONB, allowNull: false, defaultValue: [] },
//       packages: { type: Sequelize.JSONB, allowNull: false, defaultValue: [] },

//       capacity_min: { type: Sequelize.INTEGER, allowNull: false },
//       capacity_max: { type: Sequelize.INTEGER, allowNull: false },
//       rooms: { type: Sequelize.INTEGER, allowNull: false },
//       car_parking: { type: Sequelize.INTEGER, allowNull: false },
//       hall_types_note: { type: Sequelize.TEXT, allowNull: false },
//       indoor_outdoor: { type: Sequelize.STRING, allowNull: false },
//       alcohol_policy: { type: Sequelize.STRING, allowNull: false },
//       dj_policy: { type: Sequelize.STRING, allowNull: false },
//       catering_policy: { type: Sequelize.STRING, allowNull: false },
//       deco_policy: { type: Sequelize.STRING, allowNull: false },
//       timing_open: { type: Sequelize.TIME, allowNull: false },
//       timing_close: { type: Sequelize.TIME, allowNull: false },
//       timing_last_entry: { type: Sequelize.TIME, allowNull: false },

//       cancellation_policy: { type: Sequelize.TEXT, allowNull: false },
//       refund_policy: { type: Sequelize.TEXT, allowNull: false },
//       payment_terms: {
//         type: Sequelize.JSONB,
//         allowNull: false,
//         defaultValue: {},
//       },
//       tnc: { type: Sequelize.TEXT, allowNull: false },

//       blackout_dates: {
//         type: Sequelize.ARRAY(Sequelize.DATE),
//         allowNull: false,
//         defaultValue: [],
//       },
//       available_slots: {
//         type: Sequelize.JSONB,
//         allowNull: false,
//         defaultValue: [],
//       },

//       primary_cta: {
//         type: Sequelize.STRING,
//         allowNull: false,
//         defaultValue: "enquire",
//       },
//       cta_phone: { type: Sequelize.STRING, allowNull: false },
//       cta_url: { type: Sequelize.STRING, allowNull: false },
//       auto_reply: { type: Sequelize.TEXT, allowNull: false },

//       is_featured: {
//         type: Sequelize.BOOLEAN,
//         allowNull: false,
//         defaultValue: false,
//       },
//       within_24hr_available: {
//         type: Sequelize.BOOLEAN,
//         allowNull: false,
//         defaultValue: false,
//       },
//       is_feature_available: {
//         type: Sequelize.BOOLEAN,
//         allowNull: false,
//         defaultValue: false,
//       },
//       sort_weight: {
//         type: Sequelize.INTEGER,
//         allowNull: false,
//         defaultValue: 0,
//       },
//       tags: {
//         type: Sequelize.ARRAY(Sequelize.STRING),
//         allowNull: false,
//         defaultValue: [],
//       },
//       owner_id: { type: Sequelize.STRING, allowNull: false },
//       notes: { type: Sequelize.TEXT, allowNull: false },

//       created_at: {
//         type: Sequelize.DATE,
//         allowNull: false,
//         defaultValue: Sequelize.fn("NOW"),
//       },
//       updated_at: {
//         type: Sequelize.DATE,
//         allowNull: false,
//         defaultValue: Sequelize.fn("NOW"),
//       },
//       deleted_at: { type: Sequelize.DATE },
//     });

//     // Optional: add index for faster lookups
//     await queryInterface.addIndex("sub_venues", ["venues_category_id"], {
//       name: "idx_sub_venues_venues_category_id",
//     });
//   },

//   async down(queryInterface, Sequelize) {
//     await queryInterface.removeIndex(
//       "sub_venues",
//       "idx_sub_venues_venues_category_id"
//     );
//     await queryInterface.dropTable("sub_venues");
//   },
// };



"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    // Ensure 'venues_categories' table exists first
    const tableExists = await queryInterface.sequelize
      .query(`SELECT to_regclass('public.venues_categories') AS table_name`)
      .then(res => res[0][0].table_name !== null);

    if (!tableExists) {
      console.warn('⚠️ Table "venues_categories" does not exist. Skipping creation of "sub_venues".');
      return;
    }

    await queryInterface.createTable("sub_venues", {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      venues_category_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: "venues_categories", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      status: { type: Sequelize.STRING, allowNull: false, defaultValue: "draft" },
      venue_type: { type: Sequelize.STRING, allowNull: false, defaultValue: "venue" },
      name: { type: Sequelize.STRING, allowNull: false },
      slug: { type: Sequelize.STRING, allowNull: false, unique: true },
      tagline: { type: Sequelize.STRING, allowNull: false },
      subtitle: { type: Sequelize.STRING, allowNull: false },
      description: { type: Sequelize.TEXT, allowNull: false },

      rating: { type: Sequelize.DECIMAL(2, 1), allowNull: false },
      reviews_count: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      badges: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },

      media: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },
      contact: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },
      location: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },

      starting_price: { type: Sequelize.DECIMAL(12, 2), allowNull: false },
      price_unit: { type: Sequelize.STRING, allowNull: false },
      price_range: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },
      currency: { type: Sequelize.STRING, allowNull: false, defaultValue: "INR" },
      deals: { type: Sequelize.JSONB, allowNull: false, defaultValue: [] },
      packages: { type: Sequelize.JSONB, allowNull: false, defaultValue: [] },

      capacity_min: { type: Sequelize.INTEGER, allowNull: false },
      capacity_max: { type: Sequelize.INTEGER, allowNull: false },
      rooms: { type: Sequelize.INTEGER, allowNull: false },
      car_parking: { type: Sequelize.INTEGER, allowNull: false },
      hall_types_note: { type: Sequelize.TEXT, allowNull: false },
      indoor_outdoor: { type: Sequelize.STRING, allowNull: false },
      alcohol_policy: { type: Sequelize.STRING, allowNull: false },
      dj_policy: { type: Sequelize.STRING, allowNull: false },
      catering_policy: { type: Sequelize.STRING, allowNull: false },
      deco_policy: { type: Sequelize.STRING, allowNull: false },
      timing_open: { type: Sequelize.TIME, allowNull: false },
      timing_close: { type: Sequelize.TIME, allowNull: false },
      timing_last_entry: { type: Sequelize.TIME, allowNull: false },

      cancellation_policy: { type: Sequelize.TEXT, allowNull: false },
      refund_policy: { type: Sequelize.TEXT, allowNull: false },
      payment_terms: { type: Sequelize.JSONB, allowNull: false, defaultValue: {} },
      tnc: { type: Sequelize.TEXT, allowNull: false },

      blackout_dates: { type: Sequelize.ARRAY(Sequelize.DATE), allowNull: false, defaultValue: [] },
      available_slots: { type: Sequelize.JSONB, allowNull: false, defaultValue: [] },

      primary_cta: { type: Sequelize.STRING, allowNull: false, defaultValue: "enquire" },
      cta_phone: { type: Sequelize.STRING, allowNull: false },
      cta_url: { type: Sequelize.STRING, allowNull: false },
      auto_reply: { type: Sequelize.TEXT, allowNull: false },

      is_featured: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      within_24hr_available: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      is_feature_available: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      sort_weight: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      tags: { type: Sequelize.ARRAY(Sequelize.STRING), allowNull: false, defaultValue: [] },
      owner_id: { type: Sequelize.STRING, allowNull: false },
      notes: { type: Sequelize.TEXT, allowNull: false },

      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn("NOW") },
      deleted_at: { type: Sequelize.DATE },
    });

    await queryInterface.addIndex("sub_venues", ["venues_category_id"], { name: "idx_sub_venues_venues_category_id" });
  },

  async down(queryInterface, Sequelize) {
    const tableExists = await queryInterface.sequelize
      .query(`SELECT to_regclass('public.sub_venues') AS table_name`)
      .then(res => res[0][0].table_name !== null);

    if (!tableExists) {
      console.warn('⚠️ Table "sub_venues" does not exist. Skipping drop.');
      return;
    }

    await queryInterface.removeIndex("sub_venues", "idx_sub_venues_venues_category_id");
    await queryInterface.dropTable("sub_venues");
  },
};
