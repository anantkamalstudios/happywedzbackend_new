const db = require("../models");

// Create subcategory
exports.createSubCategory = async (req, res) => {
  try {
    const { name, description, vendor_type_id } = req.body;

    if (!name || !vendor_type_id) {
      return res
        .status(400)
        .json({ error: "Name and vendor_type_id are required" });
    }

    // Check if VendorType exists
    const vendorType = await db.VendorType.findByPk(vendor_type_id);
    if (!vendorType) {
      return res.status(404).json({ error: "VendorType not found" });
    }

    const subCat = await db.VendorSubCategory.create({
      name,
      description,
      vendor_type_id,
    });

    // Include the associated VendorType in the response
    const subCatWithType = await db.VendorSubCategory.findByPk(subCat.id, {
      include: [{ model: db.VendorType, as: "vendorType" }],
    });

    res.status(201).json(subCatWithType);
  } catch (err) {
    console.error("Error creating subcategory:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get all subcategories
exports.getSubCategories = async (req, res) => {
  try {
    const subs = await db.VendorSubCategory.findAll({
      include: [
        {
          model: db.VendorType,
          as: "vendorType",
          attributes: ["id", "name"],
        },
      ],
    });
    res.json(subs);
  } catch (err) {
    console.error("Error fetching subcategories:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get subcategories by VendorType
exports.getSubCategoriesByType = async (req, res) => {
  try {
    const { vendorTypeId } = req.params;

    if (!vendorTypeId) {
      return res.status(400).json({ error: "vendorTypeId is required" });
    }

    const subs = await db.VendorSubCategory.findAll({
      where: { vendor_type_id: vendorTypeId },
      include: [
        {
          model: db.VendorType,
          as: "vendorType",
          attributes: ["id", "name"],
        },
      ],
    });

    res.json(subs);
  } catch (err) {
    console.error("Error fetching subcategories by type:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get all allowed subcategories for a vendor (by vendor_id)
exports.getAllowedSubCategoriesForVendor = async (req, res) => {
  try {
    const { vendor_id } = req.params;

    if (!vendor_id) {
      return res.status(400).json({ error: "vendor_id is required" });
    }

    const vendor = await db.Vendor.findByPk(vendor_id);
    if (!vendor) {
      return res.status(404).json({ error: "Vendor not found" });
    }

    const subs = await db.VendorSubCategory.findAll({
      where: { vendor_type_id: vendor.vendor_type_id },
      attributes: ["id", "name", "vendor_type_id"],
      order: [["name", "ASC"]],
    });

    return res.json({
      vendor_id: vendor.id,
      vendor_type_id: vendor.vendor_type_id,
      subcategories: subs,
    });
  } catch (err) {
    console.error("Error fetching allowed subcategories for vendor:", err);
    res.status(500).json({ error: err.message });
  }
};

// Get single subcategory by ID
exports.getSubCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "ID is required" });
    }

    const sub = await db.VendorSubCategory.findByPk(id, {
      include: [
        {
          model: db.VendorType,
          as: "vendorType",
          attributes: ["id", "name"],
        },
      ],
    });

    if (!sub) {
      return res.status(404).json({ error: "SubCategory not found" });
    }

    res.json(sub);
  } catch (err) {
    console.error("Error fetching subcategory:", err);
    res.status(500).json({ error: err.message });
  }
};

// Update subcategory
exports.updateSubCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, vendor_type_id } = req.body;

    const sub = await db.VendorSubCategory.findByPk(id);
    if (!sub) {
      return res.status(404).json({ error: "SubCategory not found" });
    }

    // Check if VendorType exists (only if vendor_type_id is provided)
    if (vendor_type_id && vendor_type_id !== sub.vendor_type_id) {
      const vendorType = await db.VendorType.findByPk(vendor_type_id);
      if (!vendorType) {
        return res.status(404).json({ error: "VendorType not found" });
      }
    }

    await sub.update({ name, description, vendor_type_id });

    // Return updated subcategory with associations
    const updatedSubCat = await db.VendorSubCategory.findByPk(id, {
      include: [{ model: db.VendorType, as: "vendorType" }],
    });

    res.json(updatedSubCat);
  } catch (err) {
    console.error("Error updating subcategory:", err);
    res.status(500).json({ error: err.message });
  }
};

// Delete subcategory
exports.deleteSubCategory = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "ID is required" });
    }

    const sub = await db.VendorSubCategory.findByPk(id);

    if (!sub) {
      return res.status(404).json({ error: "SubCategory not found" });
    }

    // Check if subcategory has associated vendors
    const vendorCount = await db.Vendor.count({
      where: { vendor_subcategory_id: id },
    });

    if (vendorCount > 0) {
      return res.status(400).json({
        error: "Cannot delete subcategory. It has associated vendors.",
      });
    }

    await sub.destroy();
    res.json({ message: "SubCategory deleted successfully" });
  } catch (err) {
    console.error("Error deleting subcategory:", err);
    res.status(500).json({ error: err.message });
  }
};
