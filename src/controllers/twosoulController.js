const { TwoSoul, TwoSoulCategory } = require("../models");
const fs = require("fs");
const path = require("path");

// Ensure upload folder exists
const uploadDir = "uploads/twosoul";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// -------------------- TwoSoulCategory CRUD --------------------

// Create category
exports.createCategory = async (req, res) => {
    try {
        const { type, name, slug } = req.body;
        const category = await TwoSoulCategory.create({ type, name, slug });
        res.json({ message: "Category created", category });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all categories
exports.getCategories = async (req, res) => {
    try {
        const categories = await TwoSoulCategory.findAll();
        res.json(categories);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get category by ID
exports.getCategoryById = async (req, res) => {
    try {
        const category = await TwoSoulCategory.findByPk(req.params.id);
        res.json(category);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update category
exports.updateCategory = async (req, res) => {
    try {
        const { type, name, slug } = req.body;
        await TwoSoulCategory.update({ type, name, slug }, { where: { id: req.params.id } });
        res.json({ message: "Category updated" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete category
exports.deleteCategory = async (req, res) => {
    try {
        await TwoSoulCategory.destroy({ where: { id: req.params.id } });
        res.json({ message: "Category deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// -------------------- TwoSoul CRUD --------------------

// Create TwoSoul with images
exports.createTwoSoul = async (req, res) => {
    try {
        const data = req.body;
        const images = req.files ? req.files.map(file => file.filename) : [];
        const twoSoul = await TwoSoul.create({ ...data, images });
        res.json({ message: "TwoSoul created", twoSoul });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all TwoSoul
exports.getTwoSouls = async (req, res) => {
    try {
        const twoSouls = await TwoSoul.findAll({ include: { model: TwoSoulCategory, as: "category" } });
        res.json(twoSouls);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get TwoSoul by ID
exports.getTwoSoulById = async (req, res) => {
    try {
        const twoSoul = await TwoSoul.findByPk(req.params.id, { include: { model: TwoSoulCategory, as: "category" } });
        res.json(twoSoul);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update TwoSoul
exports.updateTwoSoul = async (req, res) => {
    try {
        const data = req.body;
        if (req.files) data.images = req.files.map(file => file.filename);
        await TwoSoul.update(data, { where: { id: req.params.id } });
        res.json({ message: "TwoSoul updated" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete TwoSoul
exports.deleteTwoSoul = async (req, res) => {
    try {
        await TwoSoul.destroy({ where: { id: req.params.id } });
        res.json({ message: "TwoSoul deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get TwoSouls by category type (bride/groom)
exports.getTwoSoulsByCategoryType = async (req, res) => {
    try {
        const { type } = req.params;
        const categories = await TwoSoulCategory.findAll({
            where: { type },
            include: [{ model: TwoSoul, as: "twoSouls" }],
        });
        res.json(categories);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
