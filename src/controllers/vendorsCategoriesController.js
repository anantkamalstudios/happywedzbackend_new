
// "use strict";

// const db = require("../models");
// const { sequelize } = db;

// class VenuesCategoriesController {
//     // List all categories (optionally filter by section)
//     static async list(req, res) {
//         try {
//             const section = req.query.section;
//             const where = section ? "WHERE section = :section" : "";
//             const [rows] = await sequelize.query(
//                 `SELECT * FROM venues_categories ${where} ORDER BY created_at DESC`,
//                 { replacements: section ? { section } : {} }
//             );
//             return res.json(rows);
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     // Get category by ID
//     static async getById(req, res) {
//         try {
//             const id = req.params.id;
//             const [rows] = await sequelize.query(
//                 `SELECT * FROM venues_categories WHERE id = :id`,
//                 { replacements: { id } }
//             );
//             if (!rows || rows.length === 0) {
//                 return res.status(404).json({ msg: "Not found" });
//             }
//             return res.json(rows[0]);
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     // Create new category
//     static async create(req, res) {
//         try {
//             const body = req.body || {};
//             const section = body.section;

//             // validate section
//             if (!section || !["hero", "venues"].includes(section)) {
//                 return res.status(400).json({
//                     error: "section must be 'hero' or 'venues'",
//                 });
//             }

//             // image path (only for hero)
//             const imagePath = req.file
//                 ? `/uploads/hero-section/${req.file.filename}`
//                 : body.image || null;

//             if (section === "hero") {
//                 // must have image, no category
//                 if (!imagePath) {
//                     return res
//                         .status(400)
//                         .json({ error: "image is required for hero section" });
//                 }
//                 if (body.category) {
//                     return res.status(400).json({
//                         error: "category must be null/empty for hero",
//                     });
//                 }

//                 const [[{ count }]] = await sequelize.query(
//                     `SELECT COUNT(*)::int AS count FROM venues_categories WHERE section = 'hero'`
//                 );
//                 if (count > 0) {
//                     return res.status(409).json({
//                         error: "Hero already exists. Use update.",
//                     });
//                 }
//             }

//             if (section === "venues") {
//                 // must have category, no image
//                 if (!body.category) {
//                     return res.status(400).json({
//                         error: "category is required for venues",
//                     });
//                 }
//                 if (imagePath) {
//                     return res.status(400).json({
//                         error: "image must be null for venues",
//                     });
//                 }
//             }

//             const [result] = await sequelize.query(
//                 `INSERT INTO venues_categories(section, image, category)
//                  VALUES (:section, :image, :category)
//                  RETURNING *`,
//                 {
//                     replacements: {
//                         section,
//                         image: imagePath,
//                         category: body.category || null,
//                     },
//                 }
//             );
//             return res.status(201).json(result[0]);
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     // Update category
//     static async update(req, res) {
//         try {
//             const id = req.params.id;
//             const body = req.body || {};

//             // fetch existing row
//             const [rows] = await sequelize.query(
//                 `SELECT * FROM venues_categories WHERE id = :id`,
//                 { replacements: { id } }
//             );
//             if (!rows || rows.length === 0) {
//                 return res.status(404).json({ msg: "Not found" });
//             }
//             const current = rows[0];

//             const section = body.section || current.section;
//             const imagePath = req.file
//                 ? `/uploads/hero-section/${req.file.filename}`
//                 : body.image !== undefined
//                     ? body.image
//                     : current.image;
//             const category =
//                 body.category !== undefined ? body.category : current.category;

//             if (section === "hero") {
//                 if (!imagePath) {
//                     return res.status(400).json({
//                         error: "image is required for hero section",
//                     });
//                 }
//             }
//             if (section === "venues") {
//                 if (!category) {
//                     return res.status(400).json({
//                         error: "category is required for venues",
//                     });
//                 }
//             }

//             const [result] = await sequelize.query(
//                 `UPDATE venues_categories
//                  SET section = :section,
//                      image = :image,
//                      category = :category,
//                      updated_at = NOW()
//                  WHERE id = :id
//                  RETURNING *`,
//                 { replacements: { section, image: imagePath, category, id } }
//             );
//             return res.json(result[0]);
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }

//     // Delete category
//     static async remove(req, res) {
//         try {
//             const id = req.params.id;
//             await sequelize.query(
//                 `DELETE FROM venues_categories WHERE id = :id`,
//                 { replacements: { id } }
//             );
//             return res.json({ msg: "Deleted" });
//         } catch (error) {
//             console.error(error);
//             return res.status(500).json({ error: error.message });
//         }
//     }
// }

// module.exports = VenuesCategoriesController;
"use strict";

const db = require("../models");
const { sequelize } = db;

class VendorsCategoriesController {
  static async list(req, res) {
    try {
      const section = req.query.section;
      const where = section ? "WHERE section = :section" : "";
      const [rows] = await sequelize.query(
        `SELECT * FROM vendors_categories ${where} ORDER BY created_at DESC`,
        { replacements: section ? { section } : {} }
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
      const [rows] = await sequelize.query(
        `SELECT * FROM vendors_categories WHERE id = :id`,
        { replacements: { id } }
      );
      if (!rows || rows.length === 0)
        return res.status(404).json({ msg: "Not found" });
      return res.json(rows[0]);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const body = req.body || {};
      const section = body.section;
      if (!section || !["hero", "vendors"].includes(section)) {
        return res
          .status(400)
          .json({ error: "section must be 'hero' or 'vendors'" });
      }

      // Apply file if uploaded
      const imagePath = req.file
        ? `/uploads/hero-section/${req.file.filename}`
        : body.image || null;

      if (section === "hero") {
        // Only one hero row; ensure category is null and image provided
        if (!imagePath)
          return res
            .status(400)
            .json({ error: "image is required for hero section" });
        if (body.category)
          return res
            .status(400)
            .json({ error: "category must be null/empty for hero" });

        const [[{ count }]] = await sequelize.query(
          `SELECT COUNT(*)::int AS count FROM vendors_categories WHERE section = 'hero'`
        );
        if (count > 0)
          return res
            .status(409)
            .json({ error: "Hero already exists. Use update." });
      }

      if (section === "vendors") {
        // For vendors, category is required, image must be null
        if (!body.category)
          return res
            .status(400)
            .json({ error: "category is required for vendors" });
        if (imagePath)
          return res
            .status(400)
            .json({ error: "image must be null for vendors" });
      }

      const [result] = await sequelize.query(
        `INSERT INTO vendors_categories(section, image, category)
                 VALUES (:section, :image, :category)
                 RETURNING *`,
        {
          replacements: {
            section,
            image: imagePath,
            category: body.category || null,
          },
        }
      );
      return res.status(201).json(result[0]);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }
  }

  static async update(req, res) {
    try {
      const id = req.params.id;
      const body = req.body || {};

      // load existing
      const [rows] = await sequelize.query(
        `SELECT * FROM vendors_categories WHERE id = :id`,
        { replacements: { id } }
      );
      if (!rows || rows.length === 0)
        return res.status(404).json({ msg: "Not found" });
      const current = rows[0];

      const section = body.section || current.section;
      const imagePath = req.file
        ? `/uploads/hero-section/${req.file.filename}`
        : body.image !== undefined
        ? body.image
        : current.image;
      const category =
        body.category !== undefined ? body.category : current.category;

      if (section === "hero") {
        if (!imagePath)
          return res
            .status(400)
            .json({ error: "image is required for hero section" });
      }
      if (section === "vendors") {
        if (!category)
          return res
            .status(400)
            .json({ error: "category is required for vendors" });
      }

      const [result] = await sequelize.query(
        `UPDATE vendors_categories
                 SET section = :section,
                     image = :image,
                     category = :category,
                     updated_at = NOW()
                 WHERE id = :id
                 RETURNING *`,
        { replacements: { section, image: imagePath, category, id } }
      );
      return res.json(result[0]);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }
  }

  static async remove(req, res) {
    try {
      const id = req.params.id;
      await sequelize.query(`DELETE FROM vendors_categories WHERE id = :id`, {
        replacements: { id },
      });
      return res.json({ msg: "Deleted" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = VendorsCategoriesController;