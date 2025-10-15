


const path = require("path");
const fs = require("fs");
const db = require("../models");
const { PhotographyType, PhotographyCategory } = db;

// ===============================
// Create Photography Type
// ===============================
exports.createType = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    const hero_image = req.file ? `uploads/${req.file.filename}` : null;

    const type = await PhotographyType.create({ name, description, hero_image });
    res.status(201).json(type);
  } catch (err) {
    console.error("Error creating photography type:", err);
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// Get all photography types
// ===============================
exports.getTypes = async (req, res) => {
  try {
    const types = await PhotographyType.findAll({
      attributes: ["id", "name", "description", "hero_image"],
      order: [["id", "ASC"]],
    });
    res.json(types);
  } catch (err) {
    console.error("Error fetching photography types:", err);
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// Get single type by ID (with categories)
// ===============================
exports.getTypeById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid type ID" });

    const type = await PhotographyType.findByPk(id, {
      include: [{ model: PhotographyCategory, as: "categories" }],
    });

    if (!type) return res.status(404).json({ error: "Type not found" });
    res.json(type);
  } catch (err) {
    console.error("Error fetching photography type by ID:", err);
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// Get all photography types with categories (safe against NaN)
// ===============================
exports.getTypesWithCategories = async (req, res) => {
  try {
    let { photography_type_id } = req.query;
    let whereClause = {};

    // ✅ Strong validation to handle all cases
    if (
      photography_type_id &&
      photography_type_id !== "undefined" &&
      photography_type_id !== "null" &&
      photography_type_id !== "NaN" &&
      photography_type_id !== "" &&
      !isNaN(Number(photography_type_id))
    ) {
      whereClause = { id: Number(photography_type_id) };
    }

    const types = await PhotographyType.findAll({
      where: whereClause,
      attributes: ["id", "name", "description", "hero_image"],
      include: [
        {
          model: PhotographyCategory,
          as: "categories",
          attributes: ["id", "name", "description"],
        },
      ],
      order: [["id", "ASC"]],
    });

    res.json(types);
  } catch (err) {
    console.error("Error fetching photography types with categories:", err);
    res.status(500).json({ error: err.message });
  }
};


// ===============================
// Update photography type
// ===============================
exports.updateType = async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) return res.status(400).json({ error: "Invalid type ID" });

    const { name, description } = req.body;
    const type = await PhotographyType.findByPk(id);
    if (!type) return res.status(404).json({ error: "Type not found" });

    let hero_image = type.hero_image;
    if (req.file) {
      hero_image = `uploads/${req.file.filename}`;

      // Delete old image if it exists
      if (type.hero_image) {
        const oldPath = path.join(__dirname, "../../", type.hero_image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
    }

    await type.update({ name, description, hero_image });
    res.json(type);
  } catch (err) {
    console.error("Error updating photography type:", err);
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// Delete photography type
// ===============================
exports.deleteType = async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) return res.status(400).json({ error: "Invalid type ID" });

    const type = await PhotographyType.findByPk(id);
    if (!type) return res.status(404).json({ error: "Type not found" });

    if (type.hero_image) {
      const imgPath = path.join(__dirname, "../../", type.hero_image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await type.destroy();
    res.json({ message: "Photography Type deleted successfully" });
  } catch (err) {
    console.error("Error deleting photography type:", err);
    res.status(500).json({ error: err.message });
  }
};


// const path = require("path");
// const fs = require("fs");
// const db = require("../models");
// const { PhotographyType, PhotographyCategory } = db;

// // Create Photography Type
// exports.createType = async (req, res) => {
//   try {
//     const { name, description } = req.body;
//     if (!name) return res.status(400).json({ error: "Name is required" });

//     // Store path without leading slash for consistency
//     const hero_image = req.file ? `uploads/${req.file.filename}` : null;

//     const type = await PhotographyType.create({ name, description, hero_image });
//     res.status(201).json(type);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // Get all types
// exports.getTypes = async (req, res) => {
//   try {
//     const types = await PhotographyType.findAll({
//       attributes: ["id", "name", "description", "hero_image"],
//       order: [["id", "ASC"]],
//     });
//     res.json(types);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // Get type by ID with categories
// exports.getTypeById = async (req, res) => {
//   try {
//     const id = parseInt(req.params.id, 10);
//     const type = await PhotographyType.findByPk(id, {
//       include: [{ model: PhotographyCategory, as: "categories" }],
//     });
//     if (!type) return res.status(404).json({ error: "Type not found" });
//     res.json(type);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // Get all photography types with their subcategories
// exports.getTypesWithCategories = async (req, res) => {
//   try {
//     const { photography_type_id } = req.query;
//     const whereClause = photography_type_id ? { id: photography_type_id } : {};

//     const types = await PhotographyType.findAll({
//       where: whereClause,
//       attributes: ["id", "name", "description", "hero_image"],
//       include: [
//         {
//           model: PhotographyCategory,
//           as: "categories",
//           attributes: ["id", "name", "description"],
//         },
//       ],
//       order: [["id", "ASC"]],
//     });

//     res.json(types);
//   } catch (err) {
//     console.error("Error fetching photography types with categories:", err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // Update type
// exports.updateType = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, description } = req.body;

//     const type = await PhotographyType.findByPk(id);
//     if (!type) return res.status(404).json({ error: "Type not found" });

//     let hero_image = type.hero_image;
//     if (req.file) {
//       // Store path without leading slash
//       hero_image = `uploads/${req.file.filename}`;
//       if (type.hero_image) {
//         const oldPath = path.join(__dirname, "../../", type.hero_image);
//         if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
//       }
//     }

//     await type.update({ name, description, hero_image });
//     res.json(type);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // Delete type
// exports.deleteType = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const type = await PhotographyType.findByPk(id);
//     if (!type) return res.status(404).json({ error: "Type not found" });

//     if (type.hero_image) {
//       const imgPath = path.join(__dirname, "../../", type.hero_image);
//       if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
//     }

//     await type.destroy();
//     res.json({ message: "Photography Type deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

