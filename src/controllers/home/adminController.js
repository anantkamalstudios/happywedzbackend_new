// const models = require("../../models/home");

// const getModel = (name) => {
//     const key = Object.keys(models).find(k => k.toLowerCase() === name.toLowerCase());
//     if (!key) throw new Error("Model not found");
//     return models[key];
// };

// exports.list = async (req, res) => {
//     try {
//         const M = getModel(req.params.model);
//         const items = await M.findAll({ order: [["id", "DESC"]] });
//         res.json(items);
//     } catch (e) { res.status(400).json({ message: e.message }); }
// };

// exports.get = async (req, res) => {
//     try {
//         const M = getModel(req.params.model);
//         const item = await M.findByPk(req.params.id);
//         if (!item) return res.status(404).json({ message: "Not found" });
//         res.json(item);
//     } catch (e) { res.status(400).json({ message: e.message }); }
// };

// exports.create = async (req, res) => {
//     try {
//         const M = getModel(req.params.model);
//         const item = await M.create(req.body);
//         res.status(201).json(item);
//     } catch (e) { res.status(400).json({ message: e.message }); }
// };

// exports.update = async (req, res) => {
//     try {
//         const M = getModel(req.params.model);
//         const item = await M.findByPk(req.params.id);
//         if (!item) return res.status(404).json({ message: "Not found" });
//         await item.update(req.body);
//         res.json(item);
//     } catch (e) { res.status(400).json({ message: e.message }); }
// };

// exports.remove = async (req, res) => {
//     try {
//         const M = getModel(req.params.model);
//         const item = await M.findByPk(req.params.id);
//         if (!item) return res.status(404).json({ message: "Not found" });
//         await item.destroy();
//         res.json({ message: "Deleted" });
//     } catch (e) { res.status(400).json({ message: e.message }); }
// };
const models = require("../../models/home");

// Find model dynamically
const getModel = (name) => {
    const key = Object.keys(models).find(
        (k) => k.toLowerCase() === name.toLowerCase()
    );
    if (!key) throw new Error("Model not found");
    return models[key];
};

// ✅ List all (only non-deleted)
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

// ✅ Get single item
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

// ✅ Create with validation
exports.create = async (req, res) => {
    try {
        const M = getModel(req.params.model);

        // Example validation (extend as per schema)
        if (!req.body.title && M.rawAttributes.title) {
            return res.status(400).json({ message: "Title is required" });
        }

        const item = await M.create(req.body);
        res.status(201).json(item);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};

// ✅ Update with validation
exports.update = async (req, res) => {
    try {
        const M = getModel(req.params.model);
        const item = await M.findByPk(req.params.id);
        if (!item || item.isDeleted)
            return res.status(404).json({ message: "Not found" });

        if (M.rawAttributes.title && req.body.title === "")
            return res.status(400).json({ message: "Title cannot be empty" });

        await item.update(req.body);
        res.json(item);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};

// ✅ Soft Delete (mark as deleted, not remove)
exports.remove = async (req, res) => {
    try {
        const M = getModel(req.params.model);
        const item = await M.findByPk(req.params.id);
        if (!item || item.isDeleted)
            return res.status(404).json({ message: "Not found" });

        await item.update({ isDeleted: true });
        res.json({ message: "Item soft deleted, still stored in DB" });
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};
