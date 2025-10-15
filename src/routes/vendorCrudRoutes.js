// // src/routes/vendorCrudRoutes.js
// const express = require("express");
// const router = express.Router();
// const authenticate = require("../middleware/authenticate");
// const { getProfile, updateProfile, deleteProfile } = require("../controllers/vendorCrudController");

// router.get("/me", authenticate(), getProfile);          // Get profile
// router.put("/me", authenticate(), updateProfile);       // Update profile
// router.delete("/me", authenticate(), deleteProfile);    // Delete account

// module.exports = router;


// const express = require("express");
// const router = express.Router(); // ⚠️ THIS WAS MISSING
// const vendorController = require("../controllers/vendorCrudController");
// const authMiddleware = require("../middleware/authenticate"); // optional if protected routes

// // Get all vendors
// router.get("/all", vendorController.getAllVendors);

// // Get vendor by ID
// router.get("/:id", vendorController.getVendorById);

// // Update vendor by ID
// router.put("/:id", authMiddleware, vendorController.updateVendorById);

// // Delete vendor by ID
// router.delete("/:id", authMiddleware, vendorController.deleteVendorById);

// // Delete all vendors
// router.delete("/", authMiddleware, vendorController.deleteAllVendors);

// module.exports = router;
// src/routes/vendorCrudRoutes.js
const express = require("express");
const router = express.Router();

// sahi import karo
const vendorController = require("../controllers/vendorController");

// ✅ Create Vendor
router.post("/", vendorController.register);

// ✅ Get all vendors
router.get("/", async (req, res) => {
    try {
        const vendors = await vendorController.getAllVendors(); // agar function hai
        res.json(vendors);
    } catch (err) {
        res.status(500).json({ msg: "Server error" });
    }
});

// ✅ Update vendor status
router.put("/:id/status", vendorController.updateVendorStatus);

// ✅ Delete Vendor
router.delete("/:id", async (req, res) => {
    try {
        const vendor = await vendorController.deleteVendor(req.params.id); // agar function hai
        res.json({ msg: "Vendor deleted", vendor });
    } catch (err) {
        res.status(500).json({ msg: "Server error" });
    }
});

module.exports = router;
