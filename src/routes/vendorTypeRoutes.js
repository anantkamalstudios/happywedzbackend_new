

// const express = require("express");
// const router = express.Router();
// const vendorTypeController = require("../controllers/vendorTypeController");
// const upload = require("../config/multer"); // for hero_image

// // Create vendor type
// router.post("/", upload.single("hero_image"), vendorTypeController.createVendorType);

// // Get all vendor types
// router.get("/", vendorTypeController.getVendorTypes);

// // Get vendor type by ID (with subcategories)
// router.get("/:vendorTypeId", vendorTypeController.getVendorTypeById);

// // Update vendor type
// router.put("/:id", upload.single("hero_image"), vendorTypeController.updateVendorType);

// // Delete vendor type
// router.delete("/:id", vendorTypeController.deleteVendorType);

// // Get all vendor types with subcategories (optional filter by vendor_type_id)
// router.get("/with-subcategories/all", vendorTypeController.getVendorTypesWithSubCategories);

// module.exports = router;
const express = require("express");
const router = express.Router();
const vendorTypeController = require("../controllers/vendorTypeController");
const multer = require("../config/multer"); // Multer config for hero_image

// --------------------- ROUTES ---------------------

// Create vendor type (with hero_image upload)
router.post(
  "/",
  multer.single("hero_image"),
  vendorTypeController.createVendorType
);

// Get all vendor types
router.get("/", vendorTypeController.getVendorTypes);

// Get vendor type by ID (with subcategories)
router.get("/:vendorTypeId", vendorTypeController.getVendorTypeById);

// Update vendor type (with optional hero_image upload)
router.put(
  "/:id",
  multer.single("hero_image"),
  vendorTypeController.updateVendorType
);

// Delete vendor type
router.delete("/:id", vendorTypeController.deleteVendorType);

// Get all vendor types with subcategories (optional filter by vendor_type_id)
router.get(
  "/with-subcategories/all",
  vendorTypeController.getVendorTypesWithSubCategories
);

module.exports = router;
