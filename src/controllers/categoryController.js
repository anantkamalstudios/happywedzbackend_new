
// const db = require('../models/category')
// const { SubVenue, SubVendor, Category } = db;

// // Create a sub-venue
// await SubVenue.create({
//     name: 'Sunshine Hall',
//     category_id: 'your-category-uuid',
//     status: 'draft'
// });

// // Fetch all categories
// const categories = await Category.findAll();
const db = require('../models');
const Category = db.Category;

// GET all categories
exports.getCategories = async (req, res) => {
    try {
        const categories = await Category.findAll({
            attributes: ['id', 'name']
        });
        res.json(categories);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// CREATE new category
exports.createCategory = async (req, res) => {
    try {
        const { name } = req.body;
        const category = await Category.create({ name });
        res.status(201).json(category);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
