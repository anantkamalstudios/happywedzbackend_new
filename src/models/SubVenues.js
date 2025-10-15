

// module.exports = (sequelize, DataTypes) => {
//     const SubVenue = sequelize.define('SubVenue', {
//         id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },

//         category_id: { type: DataTypes.UUID, allowNull: true },
//         status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'draft' },
//         vendor_type: { type: DataTypes.STRING, allowNull: false, defaultValue: 'venue' },

//         name: { type: DataTypes.STRING, allowNull: false },
//         slug: { type: DataTypes.STRING, allowNull: false, unique: true },
//         tagline: { type: DataTypes.STRING },
//         subtitle: { type: DataTypes.STRING },
//         description: { type: DataTypes.TEXT },

//         // SOCIAL
//         rating: { type: DataTypes.DECIMAL(2, 1) },
//         reviews_count: { type: DataTypes.INTEGER, defaultValue: 0 },
//         badges: { type: DataTypes.JSONB, defaultValue: {} },

//         // JSONB GROUPED
//         media: { type: DataTypes.JSONB, defaultValue: {} },
//         contact: { type: DataTypes.JSONB, defaultValue: {} },
//         location: { type: DataTypes.JSONB, defaultValue: {} },

//         // PRICING
//         starting_price: { type: DataTypes.DECIMAL(12, 2) },
//         price_unit: { type: DataTypes.STRING },
//         price_range: { type: DataTypes.JSONB, defaultValue: {} },
//         currency: { type: DataTypes.STRING, defaultValue: 'INR' },
//         deals: { type: DataTypes.JSONB, defaultValue: [] },
//         packages: { type: DataTypes.JSONB, defaultValue: [] },

//         // CAPACITY & SPECS
//         capacity_min: { type: DataTypes.INTEGER },
//         capacity_max: { type: DataTypes.INTEGER },
//         rooms: { type: DataTypes.INTEGER },
//         car_parking: { type: DataTypes.INTEGER },
//         hall_types_note: { type: DataTypes.TEXT },
//         indoor_outdoor: { type: DataTypes.STRING },
//         alcohol_policy: { type: DataTypes.STRING },
//         dj_policy: { type: DataTypes.STRING },
//         catering_policy: { type: DataTypes.STRING },
//         deco_policy: { type: DataTypes.STRING },
//         timing_open: { type: DataTypes.TIME },
//         timing_close: { type: DataTypes.TIME },
//         timing_last_entry: { type: DataTypes.TIME },

//         // POLICIES
//         cancellation_policy: { type: DataTypes.TEXT },
//         refund_policy: { type: DataTypes.TEXT },
//         payment_terms: { type: DataTypes.JSONB, defaultValue: {} },
//         tnc: { type: DataTypes.TEXT },

//         // AVAILABILITY
//         blackout_dates: { type: DataTypes.ARRAY(DataTypes.DATE), defaultValue: [] },
//         available_slots: { type: DataTypes.JSONB, defaultValue: [] },

//         // CTA
//         primary_cta: { type: DataTypes.STRING, defaultValue: 'enquire' },
//         cta_phone: { type: DataTypes.STRING },
//         cta_url: { type: DataTypes.STRING },
//         auto_reply: { type: DataTypes.TEXT },

//         // DISPLAY & ADMIN
//         is_featured: { type: DataTypes.BOOLEAN, defaultValue: false },
//         within_24hr_available: { type: DataTypes.BOOLEAN, defaultValue: false },
//         is_feature_available: { type: DataTypes.BOOLEAN, defaultValue: false },
//         sort_weight: { type: DataTypes.INTEGER, defaultValue: 0 },
//         tags: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
//         owner_id: { type: DataTypes.STRING },
//         notes: { type: DataTypes.TEXT },
//     }, {
//         tableName: 'sub_venues',
//         underscored: true,
//         timestamps: true,
//         paranoid: true, // enables deleted_at
//     });

//     return SubVenue;
// };
"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class SubVenue extends Model {
        static associate(models) {
            SubVenue.belongsTo(models.VenuesCategory, {
                foreignKey: "venues_category_id",
                as: "category",
            });
            SubVenue.belongsTo(models.User, {
                foreignKey: "owner_id",
                as: "owner",
            });
        }
    }

    SubVenue.init(
        {
            venues_category_id: DataTypes.INTEGER,
            status: DataTypes.STRING,
            venue_type: DataTypes.STRING,
            name: DataTypes.STRING,
            slug: DataTypes.STRING,
            tagline: DataTypes.STRING,
            subtitle: DataTypes.STRING,
            description: DataTypes.TEXT,
            rating: DataTypes.DECIMAL(2, 1),
            reviews_count: DataTypes.INTEGER,
            badges: DataTypes.JSONB,
            media: DataTypes.JSONB, // coverImage, gallery[], brochurePdf, video, view360
            contact: DataTypes.JSONB,
            location: DataTypes.JSONB,
            starting_price: DataTypes.DECIMAL(12, 2),
            price_unit: DataTypes.STRING,
            price_range: DataTypes.JSONB,
            currency: DataTypes.STRING,
            deals: DataTypes.JSONB,
            packages: DataTypes.JSONB,
            capacity_min: DataTypes.INTEGER,
            capacity_max: DataTypes.INTEGER,
            rooms: DataTypes.INTEGER,
            car_parking: DataTypes.INTEGER,
            hall_types_note: DataTypes.TEXT,
            indoor_outdoor: DataTypes.STRING,
            alcohol_policy: DataTypes.STRING,
            dj_policy: DataTypes.STRING,
            catering_policy: DataTypes.STRING,
            deco_policy: DataTypes.STRING,
            timing_open: DataTypes.TIME,
            timing_close: DataTypes.TIME,
            timing_last_entry: DataTypes.TIME,
            cancellation_policy: DataTypes.TEXT,
            refund_policy: DataTypes.TEXT,
            payment_terms: DataTypes.JSONB,
            tnc: DataTypes.TEXT,
            blackout_dates: DataTypes.ARRAY(DataTypes.DATE),
            available_slots: DataTypes.JSONB,
            primary_cta: DataTypes.STRING,
            cta_phone: DataTypes.STRING,
            cta_url: DataTypes.STRING,
            auto_reply: DataTypes.TEXT,
            is_featured: DataTypes.BOOLEAN,
            within_24hr_available: DataTypes.BOOLEAN,
            is_feature_available: DataTypes.BOOLEAN,
            sort_weight: DataTypes.INTEGER,
            tags: DataTypes.ARRAY(DataTypes.STRING),
            owner_id: DataTypes.STRING,
            notes: DataTypes.TEXT,
        },
        {
            sequelize,
            modelName: "SubVenue",
            tableName: "sub_venues",
            timestamps: true,
            paranoid: true, // ✅ soft delete (deleted_at)
            createdAt: "created_at",
            updatedAt: "updated_at",
            deletedAt: "deleted_at",
        }
    );

    return SubVenue;
};
