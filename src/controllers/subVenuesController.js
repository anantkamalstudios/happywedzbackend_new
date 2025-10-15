// "use strict";

// const db = require("../models");
// const { sequelize } = db;
// const SubVenues =
//     db.SubVenues ||
//     db.SubVenue ||
//     db.SubVenueModel ||
//     db.SubVenuesModel ||
//     db.SubVenues; // adapt if model exists

// class SubVenuesController {
//     static async list(req, res) {
//         try {
//             const [rows] = await sequelize.query(
//                 `SELECT sv.*, vc.category AS category
//          FROM sub_venues sv
//          LEFT JOIN venues_categories vc
//            ON vc.id = sv.category_id AND vc.section = 'venues'
//          ORDER BY sv.created_at DESC`
//             );
//             return res.json(rows);
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     static async getById(req, res) {
//         try {
//             const id = req.params.id;
//             const [rows] = await sequelize.query(
//                 `SELECT sv.*, vc.category AS category
//          FROM sub_venues sv
//          LEFT JOIN venues_categories vc
//            ON vc.id = sv.category_id AND vc.section = 'venues'
//          WHERE sv.id = :id`,
//                 { replacements: { id } }
//             );
//             if (!rows || rows.length === 0)
//                 return res.status(404).json({ msg: "Not found" });
//             return res.json(rows[0]);
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     static parseIncomingMedia(body, file) {
//         let incomingMedia = {};
//         try {
//             if (typeof body.media === "string")
//                 incomingMedia = JSON.parse(body.media);
//             else if (typeof body.media === "object" && body.media !== null)
//                 incomingMedia = body.media;
//         } catch (_) { }
//         return {
//             coverImage: file
//                 ? `/uploads/subvenue/${file.filename}`
//                 : incomingMedia.coverImage || "",
//             gallery: Array.isArray(incomingMedia.gallery)
//                 ? incomingMedia.gallery
//                 : [],
//             video: incomingMedia.video || { type: "", url: "", thumbnail: "" },
//             view360: incomingMedia.view360 || {
//                 type: "",
//                 embedCode: "",
//                 panoImage: "",
//                 modelUrl: "",
//             },
//             brochurePdf: incomingMedia.brochurePdf || "",
//         };
//     }

//     static async create(req, res) {
//         try {
//             const media = SubVenuesController.parseIncomingMedia(req.body, req.file);
//             const payload = { ...req.body, media };
//             const [rows] = await sequelize.query(
//                 `INSERT INTO sub_venues (
//            category_id, status, venue_type, name, slug, tagline, subtitle, description,
//            rating, reviews_count, badges, media, contact, location,
//            starting_price, price_unit, price_range, currency, deals, packages,
//            capacity_min, capacity_max, rooms, car_parking, hall_types_note, indoor_outdoor,
//            alcohol_policy, dj_policy, catering_policy, deco_policy,
//            timing_open, timing_close, timing_last_entry,
//            cancellation_policy, refund_policy, payment_terms, tnc,
//            blackout_dates, available_slots,
//            primary_cta, cta_phone, cta_url, auto_reply,
//            is_featured, within_24hr_available, is_feature_available, sort_weight, tags, owner_id, notes
//          ) VALUES (
//            :category_id, :status, :venue_type, :name, :slug, :tagline, :subtitle, :description,
//            :rating, :reviews_count, :badges, :media, :contact, :location,
//            :starting_price, :price_unit, :price_range, :currency, :deals, :packages,
//            :capacity_min, :capacity_max, :rooms, :car_parking, :hall_types_note, :indoor_outdoor,
//            :alcohol_policy, :dj_policy, :catering_policy, :deco_policy,
//            :timing_open, :timing_close, :timing_last_entry,
//            :cancellation_policy, :refund_policy, :payment_terms, :tnc,
//            :blackout_dates, :available_slots,
//            :primary_cta, :cta_phone, :cta_url, :auto_reply,
//            :is_featured, :within_24hr_available, :is_feature_available, :sort_weight, :tags, :owner_id, :notes
//          ) RETURNING *`,
//                 { replacements: { ...payload } }
//             );
//             return res.status(201).json(rows[0]);
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     static async update(req, res) {
//         try {
//             const id = req.params.id;
//             const [existingRows] = await sequelize.query(
//                 `SELECT * FROM sub_venues WHERE id = :id`,
//                 { replacements: { id } }
//             );
//             if (!existingRows || existingRows.length === 0)
//                 return res.status(404).json({ msg: "Not found" });
//             const current = existingRows[0];

//             let incomingMedia = {};
//             try {
//                 if (typeof req.body.media === "string")
//                     incomingMedia = JSON.parse(req.body.media);
//                 else if (typeof req.body.media === "object" && req.body.media !== null)
//                     incomingMedia = req.body.media;
//             } catch (_) { }

//             const media = {
//                 coverImage: req.file
//                     ? `/uploads/subvenue/${req.file.filename}`
//                     : incomingMedia.coverImage ?? current.media?.coverImage ?? "",
//                 gallery: Array.isArray(incomingMedia.gallery)
//                     ? incomingMedia.gallery
//                     : current.media?.gallery || [],
//                 video: {
//                     ...(current.media?.video || { type: "", url: "", thumbnail: "" }),
//                     ...(incomingMedia.video || {}),
//                 },
//                 view360: {
//                     ...(current.media?.view360 || {
//                         type: "",
//                         embedCode: "",
//                         panoImage: "",
//                         modelUrl: "",
//                     }),
//                     ...(incomingMedia.view360 || {}),
//                 },
//                 brochurePdf:
//                     incomingMedia.brochurePdf !== undefined
//                         ? incomingMedia.brochurePdf
//                         : current.media?.brochurePdf || "",
//             };

//             const [result] = await sequelize.query(
//                 `UPDATE sub_venues SET
//            category_id = COALESCE(:category_id, category_id),
//            status = COALESCE(:status, status),
//            venue_type = COALESCE(:venue_type, venue_type),
//            name = COALESCE(:name, name),
//            slug = COALESCE(:slug, slug),
//            tagline = COALESCE(:tagline, tagline),
//            subtitle = COALESCE(:subtitle, subtitle),
//            description = COALESCE(:description, description),
//            rating = COALESCE(:rating, rating),
//            reviews_count = COALESCE(:reviews_count, reviews_count),
//            badges = COALESCE(:badges, badges),
//            media = :media,
//            contact = COALESCE(:contact, contact),
//            location = COALESCE(:location, location),
//            starting_price = COALESCE(:starting_price, starting_price),
//            price_unit = COALESCE(:price_unit, price_unit),
//            price_range = COALESCE(:price_range, price_range),
//            currency = COALESCE(:currency, currency),
//            deals = COALESCE(:deals, deals),
//            packages = COALESCE(:packages, packages),
//            capacity_min = COALESCE(:capacity_min, capacity_min),
//            capacity_max = COALESCE(:capacity_max, capacity_max),
//            rooms = COALESCE(:rooms, rooms),
//            car_parking = COALESCE(:car_parking, car_parking),
//            hall_types_note = COALESCE(:hall_types_note, hall_types_note),
//            indoor_outdoor = COALESCE(:indoor_outdoor, indoor_outdoor),
//            alcohol_policy = COALESCE(:alcohol_policy, alcohol_policy),
//            dj_policy = COALESCE(:dj_policy, dj_policy),
//            catering_policy = COALESCE(:catering_policy, catering_policy),
//            deco_policy = COALESCE(:deco_policy, deco_policy),
//            timing_open = COALESCE(:timing_open, timing_open),
//            timing_close = COALESCE(:timing_close, timing_close),
//            timing_last_entry = COALESCE(:timing_last_entry, timing_last_entry),
//            cancellation_policy = COALESCE(:cancellation_policy, cancellation_policy),
//            refund_policy = COALESCE(:refund_policy, refund_policy),
//            payment_terms = COALESCE(:payment_terms, payment_terms),
//            tnc = COALESCE(:tnc, tnc),
//            blackout_dates = COALESCE(:blackout_dates, blackout_dates),
//            available_slots = COALESCE(:available_slots, available_slots),
//            primary_cta = COALESCE(:primary_cta, primary_cta),
//            cta_phone = COALESCE(:cta_phone, cta_phone),
//            cta_url = COALESCE(:cta_url, cta_url),
//            auto_reply = COALESCE(:auto_reply, auto_reply),
//            is_featured = COALESCE(:is_featured, is_featured),
//            within_24hr_available = COALESCE(:within_24hr_available, within_24hr_available),
//            is_feature_available = COALESCE(:is_feature_available, is_feature_available),
//            sort_weight = COALESCE(:sort_weight, sort_weight),
//            tags = COALESCE(:tags, tags),
//            owner_id = COALESCE(:owner_id, owner_id),
//            notes = COALESCE(:notes, notes),
//            updated_at = NOW()
//          WHERE id = :id
//          RETURNING *`,
//                 { replacements: { ...req.body, id, media } }
//             );
//             return res.json(result[0]);
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     static async remove(req, res) {
//         try {
//             const id = req.params.id;
//             await sequelize.query(`DELETE FROM sub_venues WHERE id = :id`, {
//                 replacements: { id },
//             });
//             return res.json({ msg: "Deleted" });
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }
// }

// module.exports = SubVenuesController;
const { SubVenue } = require("../models");

// ✅ Create SubVenue
exports.createSubVenue = async (req, res) => {
    try {
        const data = req.body;

        // Example: automatically build media URLs if provided
        const media = {
            coverImage: data.coverImage ? `/uploads/subvenues/${data.coverImage}` : null,
            gallery: data.gallery ? data.gallery.map(img => `/uploads/subvenues/${img}`) : [],
            brochurePdf: data.brochurePdf ? `/uploads/subvenues/${data.brochurePdf}` : null,
            video: data.video ? `/uploads/subvenues/${data.video}` : null,
            view360: data.view360 ? `/uploads/subvenues/${data.view360}` : null,
        };

        const subVenue = await SubVenue.create({
            ...data,
            media,
        });

        return res.status(201).json(subVenue);
    } catch (error) {
        console.error("❌ Error creating subvenue:", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ✅ Get all SubVenues
exports.getAllSubVenues = async (req, res) => {
    try {
        const subVenues = await SubVenue.findAll();
        return res.json(subVenues);
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ✅ Get SubVenue by ID
exports.getSubVenueById = async (req, res) => {
    try {
        const { id } = req.params;
        const subVenue = await SubVenue.findOne({ where: { id } });

        if (!subVenue) {
            return res.status(404).json({ message: "SubVenue not found" });
        }

        return res.json(subVenue);
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ✅ Update SubVenue
exports.updateSubVenue = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const subVenue = await SubVenue.findByPk(id);
        if (!subVenue) return res.status(404).json({ message: "SubVenue not found" });

        await subVenue.update(data);
        return res.json(subVenue);
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};

// ✅ Soft Delete SubVenue
exports.deleteSubVenue = async (req, res) => {
    try {
        const { id } = req.params;

        const subVenue = await SubVenue.findByPk(id);
        if (!subVenue) return res.status(404).json({ message: "SubVenue not found" });

        await subVenue.destroy(); // paranoid → soft delete
        return res.json({ message: "SubVenue deleted successfully" });
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message });
    }
};
