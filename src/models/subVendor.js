// // models/SubVendor.js
// module.exports = (sequelize, DataTypes) => {
//     const SubVendor = sequelize.define(
//         "SubVendor",
//         {
//             id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

//             category_id: { type: DataTypes.INTEGER, allowNull: true },
//             status: { type: DataTypes.STRING, allowNull: false, defaultValue: "draft" },
//             vendor_type: { type: DataTypes.STRING, allowNull: false, defaultValue: "vendor" },

//             name: { type: DataTypes.STRING, allowNull: false },
//             slug: { type: DataTypes.STRING, allowNull: false, unique: true },
//             tagline: { type: DataTypes.STRING },
//             subtitle: { type: DataTypes.STRING },
//             description: { type: DataTypes.TEXT },
//             email: {
//                 type: DataTypes.STRING,
//                 allowNull: true,
//                 validate: {
//                     isEmail: true,
//                 },
//             },


//             // SOCIAL
//             rating: { type: DataTypes.DECIMAL(2, 1) },
//             reviews_count: { type: DataTypes.INTEGER, defaultValue: 0 },
//             badges: { type: DataTypes.JSONB, defaultValue: {} },

//             // JSONB GROUPED
//             media: { type: DataTypes.JSONB, defaultValue: {} },
//             contact: { type: DataTypes.JSONB, defaultValue: {} },
//             location: { type: DataTypes.JSONB, defaultValue: {} },

//             // PRICING
//             starting_price: { type: DataTypes.DECIMAL(12, 2) },
//             price_unit: { type: DataTypes.STRING },
//             price_range: { type: DataTypes.JSONB, defaultValue: {} },
//             currency: { type: DataTypes.STRING, defaultValue: "INR" },
//             deals: { type: DataTypes.JSONB, defaultValue: [] },
//             packages: { type: DataTypes.JSONB, defaultValue: [] },

//             // CAPACITY & SPECS
//             capacity_min: { type: DataTypes.INTEGER },
//             capacity_max: { type: DataTypes.INTEGER },
//             rooms: { type: DataTypes.INTEGER },
//             car_parking: { type: DataTypes.INTEGER },
//             hall_types_note: { type: DataTypes.TEXT },
//             indoor_outdoor: { type: DataTypes.STRING },
//             alcohol_policy: { type: DataTypes.STRING },
//             dj_policy: { type: DataTypes.STRING },
//             catering_policy: { type: DataTypes.STRING },
//             deco_policy: { type: DataTypes.STRING },
//             timing_open: { type: DataTypes.TIME },
//             timing_close: { type: DataTypes.TIME },
//             timing_last_entry: { type: DataTypes.TIME },

//             // POLICIES
//             cancellation_policy: { type: DataTypes.TEXT },
//             refund_policy: { type: DataTypes.TEXT },
//             payment_terms: { type: DataTypes.JSONB, defaultValue: {} },
//             tnc: { type: DataTypes.TEXT },

//             // AVAILABILITY
//             blackout_dates: { type: DataTypes.ARRAY(DataTypes.DATE), defaultValue: [] },
//             available_slots: { type: DataTypes.JSONB, defaultValue: [] },

//             // CTA
//             primary_cta: { type: DataTypes.STRING, defaultValue: "enquire" },
//             cta_phone: { type: DataTypes.STRING },
//             cta_url: { type: DataTypes.STRING },
//             auto_reply: { type: DataTypes.TEXT },

//             // DISPLAY & ADMIN
//             is_featured: { type: DataTypes.BOOLEAN, defaultValue: false },
//             within_24hr_available: { type: DataTypes.BOOLEAN, defaultValue: false },
//             is_feature_available: { type: DataTypes.BOOLEAN, defaultValue: false },
//             sort_weight: { type: DataTypes.INTEGER, defaultValue: 0 },
//             tags: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
//             owner_id: { type: DataTypes.STRING },
//             notes: { type: DataTypes.TEXT },
//         },
//         {
//             tableName: "sub_vendors",
//             underscored: true,
//             timestamps: true,
//             paranoid: true, // soft delete with deleted_at
//         }
//     );

//     return SubVendor;
// };
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const SubVendor = sequelize.define(
    "SubVendor",
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

        category_id: { type: DataTypes.INTEGER, allowNull: true },
        status: { type: DataTypes.STRING, allowNull: false, defaultValue: "draft" },
        vendor_type: { type: DataTypes.STRING, allowNull: false, defaultValue: "vendor" },
        vendor_user_id: {

            type: DataTypes.INTEGER,

            allowNull: true,

            references: {

                model: "vendors",

                key: "id",

            },

        },
        name: { type: DataTypes.STRING, allowNull: false },
        slug: { type: DataTypes.STRING, allowNull: false, unique: true },
        tagline: { type: DataTypes.STRING },
        subtitle: { type: DataTypes.STRING },
        description: { type: DataTypes.TEXT },
        email: {
            type: DataTypes.STRING,
            allowNull: true,
            validate: { isEmail: true },
        },


        rating: { type: DataTypes.DECIMAL(2, 1) },
        reviews_count: { type: DataTypes.INTEGER, defaultValue: 0 },
        badges: { type: DataTypes.JSONB, defaultValue: {} },


        media: { type: DataTypes.JSONB, defaultValue: {} },
        contact: { type: DataTypes.JSONB, defaultValue: {} },
        location: { type: DataTypes.JSONB, defaultValue: {} },

        // PRICING
        starting_price: { type: DataTypes.DECIMAL(12, 2) },
        price_unit: { type: DataTypes.STRING },
        price_range: { type: DataTypes.JSONB, defaultValue: {} },
        currency: { type: DataTypes.STRING, defaultValue: "INR" },
        deals: { type: DataTypes.JSONB, defaultValue: [] },
        packages: { type: DataTypes.JSONB, defaultValue: [] },

        // CAPACITY & SPECS
        capacity_min: { type: DataTypes.INTEGER },
        capacity_max: { type: DataTypes.INTEGER },
        rooms: { type: DataTypes.INTEGER },
        car_parking: { type: DataTypes.INTEGER },
        hall_types_note: { type: DataTypes.TEXT },
        indoor_outdoor: { type: DataTypes.STRING },
        alcohol_policy: { type: DataTypes.STRING },
        dj_policy: { type: DataTypes.STRING },
        catering_policy: { type: DataTypes.STRING },
        deco_policy: { type: DataTypes.STRING },
        timing_open: { type: DataTypes.TIME },
        timing_close: { type: DataTypes.TIME },
        timing_last_entry: { type: DataTypes.TIME },

        // POLICIES
        cancellation_policy: { type: DataTypes.TEXT },
        refund_policy: { type: DataTypes.TEXT },
        payment_terms: { type: DataTypes.JSONB, defaultValue: {} },
        tnc: { type: DataTypes.TEXT },

        // AVAILABILITY
        blackout_dates: { type: DataTypes.ARRAY(DataTypes.DATE), defaultValue: [] },
        available_slots: { type: DataTypes.JSONB, defaultValue: [] },

        // CTA
        primary_cta: { type: DataTypes.STRING, defaultValue: "enquire" },
        cta_phone: { type: DataTypes.STRING },
        cta_url: { type: DataTypes.STRING },
        auto_reply: { type: DataTypes.TEXT },

        // DISPLAY & ADMIN
        is_featured: { type: DataTypes.BOOLEAN, defaultValue: false },
        within_24hr_available: { type: DataTypes.BOOLEAN, defaultValue: false },
        is_feature_available: { type: DataTypes.BOOLEAN, defaultValue: false },
        sort_weight: { type: DataTypes.INTEGER, defaultValue: 0 },
        tags: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
        owner_id: { type: DataTypes.STRING },
        notes: { type: DataTypes.TEXT },
    },
    {
        tableName: "sub_vendors",
        underscored: true,
        timestamps: true,
        paranoid: true, // soft delete with deleted_at
    }
);

module.exports = SubVendor;
