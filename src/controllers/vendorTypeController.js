
const path = require("path");
const fs = require("fs");
const db = require("../models");
const { VendorType, VendorSubCategory } = db;

// Multer upload is handled via middleware in routes (upload.single("hero_image"))

// Create Vendor Type
exports.createVendorType = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    // Save image path if uploaded
    const hero_image = req.file ? `/uploads/${req.file.filename}` : null;

    const newType = await VendorType.create({ name, description, hero_image });
    res.status(201).json(newType);
  } catch (err) {
    console.error("Error creating vendor type:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get all Vendor Types
exports.getVendorTypes = async (req, res) => {
  try {
    const types = await VendorType.findAll({
      attributes: ["id", "name", "description", "hero_image"],
      order: [["id", "ASC"]],
    });
    res.json(types);
  } catch (err) {
    console.error("Error fetching vendor types:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get single Vendor Type by ID (with subcategories)
exports.getVendorTypeById = async (req, res) => {
  try {
    const id = parseInt(req.params.vendorTypeId, 10);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid vendor type ID" });

    const vendorType = await VendorType.findByPk(id, {
      attributes: ["id", "name", "description", "hero_image"],
      include: [
        {
          model: VendorSubCategory,
          as: "subcategories",
          attributes: ["id", "name", "description"],
        },
      ],
    });

    if (!vendorType) return res.status(404).json({ error: "Vendor type not found" });
    res.json(vendorType);
  } catch (err) {
    console.error("Error fetching vendor type:", err);
    res.status(500).json({ error: err.message });
  }
};

// Update Vendor Type
exports.updateVendorType = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const vendorType = await VendorType.findByPk(id);
    if (!vendorType) return res.status(404).json({ error: "Vendor type not found" });

    // Replace hero_image if a new file is uploaded
    let hero_image = vendorType.hero_image;
    if (req.file) {
      hero_image = `/uploads/${req.file.filename}`;
      // Optionally: delete old image from server
      if (vendorType.hero_image) {
        const oldPath = path.join(__dirname, "../../", vendorType.hero_image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
    }

    await vendorType.update({ name, description, hero_image });
    res.json(vendorType);
  } catch (err) {
    console.error("Error updating vendor type:", err);
    res.status(500).json({ error: err.message });
  }
};

// Delete Vendor Type
exports.deleteVendorType = async (req, res) => {
  try {
    const { id } = req.params;
    const vendorType = await VendorType.findByPk(id);
    if (!vendorType) return res.status(404).json({ error: "Vendor type not found" });

    // Delete hero_image from server if exists
    if (vendorType.hero_image) {
      const imgPath = path.join(__dirname, "../../", vendorType.hero_image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }

    await vendorType.destroy();
    res.json({ message: "Vendor type deleted successfully" });
  } catch (err) {
    console.error("Error deleting vendor type:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get all Vendor Types with subcategories (optional filter by vendor_type_id)
exports.getVendorTypesWithSubCategories = async (req, res) => {
  try {
    const { vendor_type_id } = req.query;
    const whereClause = vendor_type_id ? { id: vendor_type_id } : {};

    const vendorTypes = await VendorType.findAll({
      where: whereClause,
      attributes: ["id", "name", "description", "hero_image"],
      include: [
        {
          model: VendorSubCategory,
          as: "subcategories",
          attributes: ["id", "name", "description"],
        },
      ],
      order: [["id", "ASC"]],
    });

    res.json(vendorTypes);
  } catch (err) {
    console.error("Error fetching vendor types with subcategories:", err);
    res.status(500).json({ error: err.message });
  }
};
