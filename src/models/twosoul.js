"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class TwoSoul extends Model {
        static associate(models) {
            TwoSoul.belongsTo(models.TwoSoulCategory, {
                foreignKey: "category_id",
                as: "category",
            });
        }
    }

    TwoSoul.init(
        {
            category_id: DataTypes.INTEGER,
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
            media: DataTypes.JSONB,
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
            images: DataTypes.ARRAY(DataTypes.STRING),
        },
        {
            sequelize,
            modelName: "TwoSoul",
            tableName: "two_souls",
            timestamps: true,
            paranoid: true,
            createdAt: "created_at",
            updatedAt: "updated_at",
            deletedAt: "deleted_at",
        }
    );

    return TwoSoul;
};
