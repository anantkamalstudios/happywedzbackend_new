// const { PhotographyCategory } = require("../models");

// // Create category
// exports.createCategory = async (req, res) => {
//     try {
//         const category = await PhotographyCategory.create(req.body);
//         res.status(201).json({ message: "Category created successfully", data: category });
//     } catch (error) {
//         res.status(500).json({ message: "Error creating category", error: error.message });
//     }
// };

// // Get all categories
// exports.getAllCategories = async (req, res) => {
//     try {
//         const categories = await PhotographyCategory.findAll();
//         res.json(categories);
//     } catch (error) {
//         res.status(500).json({ message: "Error fetching categories", error: error.message });
//     }
// };

// // Get category by ID
// exports.getCategoryById = async (req, res) => {
//     try {
//         const category = await PhotographyCategory.findByPk(req.params.id);
//         if (!category) return res.status(404).json({ message: "Category not found" });
//         res.json(category);
//     } catch (error) {
//         res.status(500).json({ message: "Error fetching category", error: error.message });
//     }
// };

// // Update category
// exports.updateCategory = async (req, res) => {
//     try {
//         const category = await PhotographyCategory.findByPk(req.params.id);
//         if (!category) return res.status(404).json({ message: "Category not found" });

//         await category.update(req.body);
//         res.json({ message: "Category updated successfully", data: category });
//     } catch (error) {
//         res.status(500).json({ message: "Error updating category", error: error.message });
//     }
// };

// // Soft delete category
// exports.deleteCategory = async (req, res) => {
//     try {
//         const category = await PhotographyCategory.findByPk(req.params.id);
//         if (!category) return res.status(404).json({ message: "Category not found" });

//         await category.destroy();
//         res.json({ message: "Category deleted successfully" });
//     } catch (error) {
//         res.status(500).json({ message: "Error deleting category", error: error.message });
//     }
// };
const db = require("../models");
const { PhotographyCategory, PhotographyType } = db;

// Create Photography Category
exports.createCategory = async (req, res) => {
  try {
    const { name, description, photography_type_id } = req.body;
    if (!name || !photography_type_id)
      return res.status(400).json({ error: "Name and type required" });

    const type = await PhotographyType.findByPk(photography_type_id);
    if (!type) return res.status(404).json({ error: "Type not found" });

    const category = await PhotographyCategory.create({ name, description, photography_type_id });
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await PhotographyCategory.findAll({
      include: [{ model: PhotographyType, as: "type", attributes: ["id", "name"] }],
    });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get categories by type
exports.getCategoriesByType = async (req, res) => {
  try {
    const { typeId } = req.params;
    const categories = await PhotographyCategory.findAll({
      where: { photography_type_id: typeId },
      include: [{ model: PhotographyType, as: "type", attributes: ["id", "name"] }],
    });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update category
exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, photography_type_id } = req.body;

    const category = await PhotographyCategory.findByPk(id);
    if (!category) return res.status(404).json({ error: "Category not found" });

    if (photography_type_id && photography_type_id !== category.photography_type_id) {
      const type = await PhotographyType.findByPk(photography_type_id);
      if (!type) return res.status(404).json({ error: "Type not found" });
    }

    await category.update({ name, description, photography_type_id });
    const updated = await PhotographyCategory.findByPk(id, {
      include: [{ model: PhotographyType, as: "type" }],
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete category
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await PhotographyCategory.findByPk(id);
    if (!category) return res.status(404).json({ error: "Category not found" });

    await category.destroy();
    res.json({ message: "Photography Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

