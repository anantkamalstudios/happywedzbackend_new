


const express = require("express");
const router = express.Router();
const vendorController = require("../controllers/vendorController");

// Auth
// router.post("/register", vendorController.registerVendor);
router.post("/register", vendorController.registerVendor);
router.post("/login", vendorController.loginVendor);
router.post("/login-otp", vendorController.loginVendorOTP);
router.post("/google-auth", vendorController.googleAuthVendor);
router.post("/forgot-password", vendorController.forgotPassword);
router.post("/reset-password", vendorController.resetPassword);

// CRUD
router.get("/", vendorController.getAllVendors);
router.get("/:id", vendorController.getVendorById);
router.put("/:id", vendorController.updateVendor);
router.delete("/:id", vendorController.softDeleteVendor);

// Admin Approve / Reject
router.put("/:id/approve", vendorController.approveVendor);
router.put("/:id/reject", vendorController.rejectVendor);

router.post("/increment-view/:vendorId", vendorController.incrementProfileView);
router.get("/profile-views/:vendorId", vendorController.getProfileViews);

module.exports = router;

// router.put("/:id/reject", vendorController.rejectVendor);

// module.exports = router;
