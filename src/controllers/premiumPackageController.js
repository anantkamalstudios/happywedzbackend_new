const { PremiumPackage, PackageFeature } = require("../models");

const premiumPackageController = {
    async create(req, res) {
        try {
            const { name, type, popular } = req.body;
            const pkg = await PremiumPackage.create({ name, type, popular });
            res.status(201).json(pkg);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },
    async list(req, res) {
        try {
            const pkgs = await PremiumPackage.findAll();
            res.json(pkgs);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    async getById(req, res) {
        try {
            const pkg = await PremiumPackage.findByPk(req.params.id);
            if (!pkg) return res.status(404).json({ error: "Not found" });
            res.json(pkg);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    async update(req, res) {
        try {
            const pkg = await PremiumPackage.findByPk(req.params.id);
            if (!pkg) return res.status(404).json({ error: "Not found" });
            const { name, type, popular } = req.body;
            pkg.name = name ?? pkg.name;
            pkg.type = type ?? pkg.type;
            pkg.popular = popular ?? pkg.popular;
            await pkg.save();
            res.json(pkg);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },
    async remove(req, res) {
        try {
            const pkg = await PremiumPackage.findByPk(req.params.id);
            if (!pkg) return res.status(404).json({ error: "Not found" });
            await pkg.destroy();
            res.json({ message: "Deleted" });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },
};

const packageFeatureController = {
    async create(req, res) {
        try {
            const { package_id, feature } = req.body;
            const pf = await PackageFeature.create({ package_id, feature });
            res.status(201).json(pf);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },
    async list(req, res) {
        try {
            const features = await PackageFeature.findAll();
            res.json(features);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    async getById(req, res) {
        try {
            const pf = await PackageFeature.findByPk(req.params.id);
            if (!pf) return res.status(404).json({ error: "Not found" });
            res.json(pf);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    async update(req, res) {
        try {
            const pf = await PackageFeature.findByPk(req.params.id);
            if (!pf) return res.status(404).json({ error: "Not found" });
            const { feature } = req.body;
            pf.feature = feature ?? pf.feature;
            await pf.save();
            res.json(pf);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },
    async remove(req, res) {
        try {
            const pf = await PackageFeature.findByPk(req.params.id);
            if (!pf) return res.status(404).json({ error: "Not found" });
            await pf.destroy();
            res.json({ message: "Deleted" });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },
};

module.exports = { premiumPackageController, packageFeatureController };
