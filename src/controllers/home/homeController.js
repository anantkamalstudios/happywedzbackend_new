// const {
//     Hero, RealWeddingPhotos, Category, Service, InspirationTeasers, City,
//     Testimonial, Stat, PopularVenues, PlanPerfectDay, Blog, Faq
// } = require("../../models/home/index");

// exports.getHome = async (req, res) => {
//     try {
//         const [
//             hero, about, categories, services, InspirationTeasers, cities,
//             testimonials, stats, PopularVenues, PlanPerfectDay, blogs, faqs
//         ] = await Promise.all([
//             Hero.findAll({ order: [["id", "DESC"]], limit: 1 }),
//             RealWeddingPhotos.findAll({ order: [["id", "DESC"]], limit: 1 }),
//             Category.findAll({ order: [["id", "ASC"]] }),
//             Service.findAll({ order: [["id", "ASC"]] }),
//             InspirationTeasers.findAll({ order: [["id", "DESC"]], limit: 12 }),
//             City.findAll({ order: [["listing_count", "DESC"]] }),
//             Testimonial.findAll({ order: [["id", "DESC"]], limit: 8 }),
//             Stat.findAll({ order: [["id", "ASC"]] }),
//             PopularVenues.findAll({ order: [["id", "DESC"]], limit: 12 }),
//             PlanPerfectDay.findAll({ order: [["id", "ASC"]] }),
//             Blog.findAll({ order: [["id", "DESC"]], limit: 6 }),
//             Faq.findAll({ order: [["id", "ASC"]] }),
//         ]);

//         res.json({
//             data: {
//                 section1: hero,          // ← alias to match your “section1”
//                 RealWeddingPhotos,                   // about
//                 categories,              // categories grid
//                 services,                // services/why-us
//                 InspirationTeasers,                 // featured vendors/cards
//                 cities,                  // popular cities
//                 testimonials,            // reviews
//                 stats,                   // counters
//                 popularvenues,                 // photos
//                 PlanPerfectDay,                // brands
//                 blogs,                   // latest blogs
//                 faqs                     // common questions
//             }
//         });
//     } catch (e) {
//         console.error("Home fetch error:", e);
//         res.status(500).json({ message: "Server error" });
//     }
// };
const models = require("../../models/home/index");

// Find model dynamically
const getModel = (name) => {
    const key = Object.keys(models).find(
        (k) => k.toLowerCase() === name.toLowerCase()
    );
    if (!key) throw new Error("Model not found");
    return models[key];
};

// List all
exports.list = async (req, res) => {
    try {
        const M = getModel(req.params.model);
        const items = await M.findAll({
            where: { isDeleted: false },
            order: [["id", "DESC"]],
        });
        res.json(items);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};

// Get one
exports.get = async (req, res) => {
    try {
        const M = getModel(req.params.model);
        const item = await M.findOne({
            where: { id: req.params.id, isDeleted: false },
        });
        if (!item) return res.status(404).json({ message: "Not found" });
        res.json(item);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};

// Create
exports.create = async (req, res) => {
    try {
        const M = getModel(req.params.model);

        if (req.file) {
            req.body.image = `/uploads/${req.params.model}/${req.file.filename}`;
        }

        const item = await M.create(req.body);
        res.status(201).json(item);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};

// Update
exports.update = async (req, res) => {
    try {
        const M = getModel(req.params.model);
        const item = await M.findByPk(req.params.id);

        if (!item || item.isDeleted) {
            return res.status(404).json({ message: "Not found" });
        }

        if (req.file) {
            req.body.image = `/uploads/${req.params.model}/${req.file.filename}`;
        }

        await item.update(req.body);
        res.json(item);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};

// Soft delete
exports.remove = async (req, res) => {
    try {
        const M = getModel(req.params.model);
        const item = await M.findByPk(req.params.id);

        if (!item || item.isDeleted)
            return res.status(404).json({ message: "Not found" });

        await item.update({ isDeleted: true });
        res.json({ message: "Item soft deleted" });
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};
