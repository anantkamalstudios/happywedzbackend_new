const express = require("express");
const router = express.Router();
const {
    premiumPackageController,
    packageFeatureController,
} = require("../controllers/premiumPackageController");

// Premium Package CRUD
router.post("/packages", premiumPackageController.create);
router.get("/packages", premiumPackageController.list);
router.get("/packages/:id", premiumPackageController.getById);
router.put("/packages/:id", premiumPackageController.update);
router.delete("/packages/:id", premiumPackageController.remove);

// Package Feature CRUD
router.post("/package-features", packageFeatureController.create);
router.get("/package-features", packageFeatureController.list);
router.get("/package-features/:id", packageFeatureController.getById);
router.put("/package-features/:id", packageFeatureController.update);
router.delete("/package-features/:id", packageFeatureController.remove);

module.exports = router;
