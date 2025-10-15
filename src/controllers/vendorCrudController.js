// // src/controllers/vendorCrudController.js
// const Vendor = require("../models/Vendor");
// const bcrypt = require("bcryptjs");

// // GET vendor profile
// exports.getProfile = async (req, res) => {
//     try {
//         const vendor = await Vendor.findByPk(req.vendor.id);
//         if (!vendor) return res.status(404).json({ message: "Vendor not found" });
//         res.json({ vendor });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Server error" });
//     }
// };

// // UPDATE vendor profile
// exports.updateProfile = async (req, res) => {
//     try {
//         const vendor = await Vendor.findByPk(req.vendor.id);
//         if (!vendor) return res.status(404).json({ message: "Vendor not found" });

//         const updates = { ...req.body };

//         // Hash password if updated
//         if (updates.password) {
//             updates.password = await bcrypt.hash(updates.password, 10);
//         }

//         await vendor.update(updates);
//         res.json({ message: "Profile updated", vendor });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Server error" });
//     }
// };

// // DELETE vendor account
// exports.deleteProfile = async (req, res) => {
//     try {
//         const vendor = await Vendor.findByPk(req.vendor.id);
//         if (!vendor) return res.status(404).json({ message: "Vendor not found" });

//         await vendor.destroy();
//         res.json({ message: "Vendor account deleted" });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Server error" });
//     }
// };
// src/controllers/vendorCrudController.js
const Vendor = require("../models/Vendor");
const bcrypt = require("bcrypt");

// ================= GET ALL VENDORS =================
exports.getAllVendors = async (req, res) => {
    try {
        const vendors = await Vendor.findAll();
        res.json({ vendors });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// ================= GET VENDOR BY ID =================
exports.getVendorById = async (req, res) => {
    try {
        const vendor = await Vendor.findByPk(req.params.id);
        if (!vendor) return res.status(404).json({ message: "Vendor not found" });
        res.json({ vendor });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// ================= UPDATE VENDOR BY ID =================
exports.updateVendorById = async (req, res) => {
    try {
        const vendor = await Vendor.findByPk(req.params.id);
        if (!vendor) return res.status(404).json({ message: "Vendor not found" });

        const updates = { ...req.body };

        // Hash password if updated
        if (updates.password) {
            updates.password = await bcrypt.hash(updates.password, 10);
        }

        await vendor.update(updates);
        res.json({ message: "Vendor updated", vendor });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// ================= DELETE VENDOR BY ID =================
exports.deleteVendorById = async (req, res) => {
    try {
        const vendor = await Vendor.findByPk(req.params.id);
        if (!vendor) return res.status(404).json({ message: "Vendor not found" });

        await vendor.destroy();
        res.json({ message: "Vendor deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// ================= DELETE ALL VENDORS =================
exports.deleteAllVendors = async (req, res) => {
    try {
        const count = await Vendor.destroy({ where: {}, truncate: true });
        res.json({ message: `Deleted ${count} vendors` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
