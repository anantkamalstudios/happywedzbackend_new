
// "use strict";

// const db = require("../models");
// const { sequelize, Sequelize } = db;
// const { Op } = Sequelize;
// const SubVendor = db.SubVendor;

// class SubVendorsController {
//     static async list(req, res) {
//         try {
//             const [rows] = await sequelize.query(
//                 `SELECT sv.*, vc.category AS category
//                  FROM sub_vendors sv
//                  LEFT JOIN vendors_categories vc
//                   ON vc.id = sv.category_id AND vc.section = 'vendors'
//                  ORDER BY sv.created_at DESC`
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

//             const vendor = await SubVendor.findByPk(id);
//             if (!vendor) {
//                 return res.status(404).json({ error: "Vendor not found" });
//             }

//             const [rows] = await sequelize.query(
//                 `SELECT sv.*, vc.category AS category
//                  FROM sub_vendors sv
//                  LEFT JOIN vendors_categories vc
//                   ON vc.id = sv.category_id AND vc.section = 'vendors'
//                  WHERE sv.id = :id`,
//                 { replacements: { id } }
//             );

//             if (!rows || rows.length === 0) {
//                 return res.status(404).json({ msg: "SubVendor not found" });
//             }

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
//                 ? `/uploads/subvendor/${file.filename}`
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
//             const media = SubVendorsController.parseIncomingMedia(req.body, req.file);
//             const payload = { ...req.body, media };
//             if (!payload.vendor_user_id) {

//                 payload.vendor_user_id = null;

//             }
//             const vendor = await SubVendor.create(payload);
//             return res
//                 .status(201)
//                 .json({ msg: "Vendor created successfully", vendor });
//         } catch (error) {
//             console.error(error);
//             if (
//                 error.name === "SequelizeValidationError" ||
//                 error.name === "SequelizeDatabaseError"
//             ) {
//                 return res.status(400).json({
//                     error: error.errors
//                         ? error.errors.map((e) => e.message)
//                         : error.message,
//                 });
//             }
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     static async update(req, res) {
//         try {
//             const id = req.params.id;
//             const vendor = await SubVendor.findByPk(id);
//             if (!vendor) return res.status(404).json({ error: "Vendor not found" });

//             let incomingMedia = {};
//             try {
//                 if (typeof req.body.media === "string")
//                     incomingMedia = JSON.parse(req.body.media);
//                 else if (typeof req.body.media === "object" && req.body.media !== null)
//                     incomingMedia = req.body.media;
//             } catch (_) { }

//             const mergedMedia = {
//                 coverImage: req.file
//                     ? `/uploads/subvendor/${req.file.filename}`
//                     : incomingMedia.coverImage ?? vendor.media?.coverImage ?? "",
//                 gallery: Array.isArray(incomingMedia.gallery)
//                     ? incomingMedia.gallery
//                     : vendor.media?.gallery || [],
//                 video: {
//                     ...(vendor.media?.video || { type: "", url: "", thumbnail: "" }),
//                     ...(incomingMedia.video || {}),
//                 },
//                 view360: {
//                     ...(vendor.media?.view360 || {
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
//                         : vendor.media?.brochurePdf || "",
//             };

//             const payload = { ...req.body, media: mergedMedia };
//             await vendor.update(payload);
//             return res.json({ msg: "Vendor updated successfully", vendor });
//         } catch (error) {
//             console.error(error);
//             if (
//                 error.name === "SequelizeValidationError" ||
//                 error.name === "SequelizeDatabaseError"
//             ) {
//                 return res.status(400).json({
//                     error: error.errors
//                         ? error.errors.map((e) => e.message)
//                         : error.message,
//                 });
//             }
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     static async remove(req, res) {
//         try {
//             const id = req.params.id;
//             const vendor = await SubVendor.findByPk(id);
//             if (!vendor) return res.status(404).json({ error: "Vendor not found" });

//             await vendor.destroy();
//             return res.json({ msg: "Vendor soft deleted successfully" });
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     // ✅ Correct place for filterVendors
//     static async filterVendors(req, res) {
//         try {
//             const {
//                 category,
//                 city,
//                 state,
//                 priceMin,
//                 priceMax,
//                 capacityMin,
//                 capacityMax,
//                 rating,
//                 tags,
//                 search,
//                 sort,
//                 page = 1,
//                 limit = 20,
//             } = req.query;

//             let where = {};

//             if (category) where.category_id = parseInt(category);
//             if (city) where["location.city"] = city;
//             if (state) where["location.state"] = state;
//             if (rating) where.rating = { [Op.gte]: parseFloat(rating) };

//             if (priceMin || priceMax) {
//                 where.starting_price = {};
//                 if (priceMin) where.starting_price[Op.gte] = parseFloat(priceMin);
//                 if (priceMax) where.starting_price[Op.lte] = parseFloat(priceMax);
//             }

//             if (capacityMin || capacityMax) {
//                 if (capacityMin) where.capacity_min = { [Op.gte]: parseInt(capacityMin) };
//                 if (capacityMax) where.capacity_max = { [Op.lte]: parseInt(capacityMax) };
//             }

//             if (tags) {
//                 const tagArray = tags.split(",");
//                 where.tags = { [Op.contains]: tagArray };
//             }

//             if (search) {
//                 where[Op.or] = [
//                     { name: { [Op.iLike]: `%${search}%` } },
//                     { subtitle: { [Op.iLike]: `%${search}%` } },
//                     { description: { [Op.iLike]: `%${search}%` } },
//                 ];
//             }

//             // Sorting
//             let order = [["sort_weight", "DESC"]];
//             if (sort) {
//                 switch (sort) {
//                     case "price_asc": order = [["starting_price", "ASC"]]; break;
//                     case "price_desc": order = [["starting_price", "DESC"]]; break;
//                     case "rating_desc": order = [["rating", "DESC"]]; break;
//                     case "newest": order = [["createdAt", "DESC"]]; break;
//                     case "featured": order = [["is_featured", "DESC"]]; break;
//                 }
//             }

//             const offset = (parseInt(page) - 1) * parseInt(limit);

//             const vendors = await SubVendor.findAll({
//                 where,
//                 order,
//                 limit: parseInt(limit),
//                 offset,
//             });

//             const totalCount = await SubVendor.count({ where });

//             res.json({
//                 success: true,
//                 page: parseInt(page),
//                 totalPages: Math.ceil(totalCount / limit),
//                 totalCount,
//                 count: vendors.length,
//                 data: vendors,
//             });
//         } catch (err) {
//             console.error(err);
//             res.status(500).json({ error: err.message });
//         }
//     }
// }

// module.exports = SubVendorsController;
"use strict";

const db = require("../models");
const { sequelize, Sequelize } = db;
const { Op } = Sequelize;
const SubVendor = db.SubVendor;

class SubVendorsController {
    static async list(req, res) {
        try {
            const [rows] = await sequelize.query(
                `SELECT sv.*, vc.category AS category
                 FROM sub_vendors sv
                 LEFT JOIN vendors_categories vc
                   ON vc.id = sv.category_id AND vc.section = 'vendors'
                 ORDER BY sv.created_at DESC`
            );
            return res.json(rows);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: error.message });
        }
    }

    static async getById(req, res) {
        try {
            const id = req.params.id;
            const vendor = await SubVendor.findByPk(id);
            if (!vendor) return res.status(404).json({ error: "Vendor not found" });

            const [rows] = await sequelize.query(
                `SELECT sv.*, vc.category AS category
                 FROM sub_vendors sv
                 LEFT JOIN vendors_categories vc
                   ON vc.id = sv.category_id AND vc.section = 'vendors'
                 WHERE sv.id = :id`,
                { replacements: { id } }
            );

            if (!rows || rows.length === 0) return res.status(404).json({ msg: "SubVendor not found" });

            return res.json(rows[0]);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: error.message });
        }
    }

    static parseIncomingMedia(body, file) {
        let incomingMedia = {};
        try {
            if (typeof body.media === "string")
                incomingMedia = JSON.parse(body.media);
            else if (typeof body.media === "object" && body.media !== null)
                incomingMedia = body.media;
        } catch (_) { }

        return {
            coverImage: file ? `/uploads/subvendor/${file.filename}` : incomingMedia.coverImage || "",
            gallery: Array.isArray(incomingMedia.gallery) ? incomingMedia.gallery : [],
            video: incomingMedia.video || { type: "", url: "", thumbnail: "" },
            view360: incomingMedia.view360 || { type: "", embedCode: "", panoImage: "", modelUrl: "" },
            brochurePdf: incomingMedia.brochurePdf || "",
        };
    }

    static async create(req, res) {
        try {
            if (!req.session.loggedIn || req.session.role !== "vendor") {
                return res.status(403).json({ message: "Forbidden: Vendor not logged in" });
            }

            const media = SubVendorsController.parseIncomingMedia(req.body, req.file);
            const payload = { ...req.body, media, vendor_user_id: req.session.vendorId };

            const subVendor = await SubVendor.create(payload);
            return res.status(201).json({ msg: "SubVendor created successfully", subVendor });
        } catch (error) {
            console.error(error);
            if (error.name === "SequelizeValidationError" || error.name === "SequelizeDatabaseError") {
                return res.status(400).json({
                    error: error.errors ? error.errors.map((e) => e.message) : error.message,
                });
            }
            return res.status(500).json({ error: error.message });
        }
    }

    static async update(req, res) {
        try {
            if (!req.session.loggedIn || req.session.role !== "vendor") {
                return res.status(403).json({ message: "Forbidden: Vendor not logged in" });
            }

            const id = req.params.id;
            const subVendor = await SubVendor.findByPk(id);
            if (!subVendor) return res.status(404).json({ error: "SubVendor not found" });

            if (subVendor.vendor_user_id !== req.session.vendorId) {
                return res.status(403).json({ message: "Forbidden: You can only update your own SubVendors" });
            }

            let incomingMedia = {};
            try {
                if (typeof req.body.media === "string")
                    incomingMedia = JSON.parse(req.body.media);
                else if (typeof req.body.media === "object" && req.body.media !== null)
                    incomingMedia = req.body.media;
            } catch (_) { }

            const mergedMedia = {
                coverImage: req.file
                    ? `/uploads/subvendor/${req.file.filename}`
                    : incomingMedia.coverImage ?? subVendor.media?.coverImage ?? "",
                gallery: Array.isArray(incomingMedia.gallery)
                    ? incomingMedia.gallery
                    : subVendor.media?.gallery || [],
                video: { ...(subVendor.media?.video || { type: "", url: "", thumbnail: "" }), ...(incomingMedia.video || {}) },
                view360: { ...(subVendor.media?.view360 || { type: "", embedCode: "", panoImage: "", modelUrl: "" }), ...(incomingMedia.view360 || {}) },
                brochurePdf: incomingMedia.brochurePdf !== undefined ? incomingMedia.brochurePdf : subVendor.media?.brochurePdf || "",
            };

            const payload = { ...req.body, media: mergedMedia };
            await subVendor.update(payload);
            return res.json({ msg: "SubVendor updated successfully", subVendor });
        } catch (error) {
            console.error(error);
            if (error.name === "SequelizeValidationError" || error.name === "SequelizeDatabaseError") {
                return res.status(400).json({
                    error: error.errors ? error.errors.map((e) => e.message) : error.message,
                });
            }
            return res.status(500).json({ error: error.message });
        }
    }

    static async remove(req, res) {
        try {
            if (!req.session.loggedIn || req.session.role !== "vendor") {
                return res.status(403).json({ message: "Forbidden: Vendor not logged in" });
            }

            const id = req.params.id;
            const subVendor = await SubVendor.findByPk(id);
            if (!subVendor) return res.status(404).json({ error: "SubVendor not found" });

            if (subVendor.vendor_user_id !== req.session.vendorId) {
                return res.status(403).json({ message: "Forbidden: You can only delete your own SubVendors" });
            }

            await subVendor.destroy();
            return res.json({ msg: "SubVendor deleted successfully" });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ error: error.message });
        }
    }

    static async mySubVendors(req, res) {
        try {
            if (!req.session.loggedIn || req.session.role !== "vendor") {
                return res.status(403).json({ message: "Forbidden: Vendor not logged in" });
            }

            const vendorId = req.session.vendorId;
            const subVendors = await SubVendor.findAll({ where: { vendor_user_id: vendorId } });

            return res.json(subVendors);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ error: err.message });
        }
    }

    static async filterVendors(req, res) {
        try {
            const {
                category, city, state, priceMin, priceMax, capacityMin, capacityMax, rating,
                tags, search, sort, page = 1, limit = 20
            } = req.query;

            let where = {};
            if (category) where.category_id = parseInt(category);
            if (city) where["location.city"] = city;
            if (state) where["location.state"] = state;
            if (rating) where.rating = { [Op.gte]: parseFloat(rating) };
            if (priceMin || priceMax) {
                where.starting_price = {};
                if (priceMin) where.starting_price[Op.gte] = parseFloat(priceMin);
                if (priceMax) where.starting_price[Op.lte] = parseFloat(priceMax);
            }
            if (capacityMin || capacityMax) {
                if (capacityMin) where.capacity_min = { [Op.gte]: parseInt(capacityMin) };
                if (capacityMax) where.capacity_max = { [Op.lte]: parseInt(capacityMax) };
            }
            if (tags) {
                const tagArray = tags.split(",");
                where.tags = { [Op.contains]: tagArray };
            }
            if (search) {
                where[Op.or] = [
                    { name: { [Op.iLike]: `%${search}%` } },
                    { subtitle: { [Op.iLike]: `%${search}%` } },
                    { description: { [Op.iLike]: `%${search}%` } },
                ];
            }

            let order = [["sort_weight", "DESC"]];
            if (sort) {
                switch (sort) {
                    case "price_asc": order = [["starting_price", "ASC"]]; break;
                    case "price_desc": order = [["starting_price", "DESC"]]; break;
                    case "rating_desc": order = [["rating", "DESC"]]; break;
                    case "newest": order = [["createdAt", "DESC"]]; break;
                    case "featured": order = [["is_featured", "DESC"]]; break;
                }
            }

            const offset = (parseInt(page) - 1) * parseInt(limit);

            const vendors = await SubVendor.findAll({ where, order, limit: parseInt(limit), offset });
            const totalCount = await SubVendor.count({ where });

            res.json({
                success: true,
                page: parseInt(page),
                totalPages: Math.ceil(totalCount / limit),
                totalCount,
                count: vendors.length,
                data: vendors,
            });
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = SubVendorsController;
