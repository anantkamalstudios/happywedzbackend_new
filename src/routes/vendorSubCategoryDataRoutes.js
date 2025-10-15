// const express = require("express");
// const router = express.Router();
// const controller = require("../controllers/vendorSubCategoryDataController");

// // // Save vendor subcategory data
// // router.post("/", controller.addSubCategoryData);
// // router.put("/:id", controller.updateSubCategoryData);
// // router.delete("/:id", controller.deleteSubCategoryData);

// // // Get all vendor subcategory data
// // // router.get("/", controller.getAllSubCategoryData);

// // router.get("/", controller.getAllSubCategoryData);
// // router.get("/:id", controller.getSubCategoryDataById);
// // // Get all subcategory data grouped by subcategory
// // router.get("/grouped", controller.getSubCategoryDataGrouped);

// // // Get subcategory data by specific subcategory ID
// // router.get("/subcategory/:subcategory_id", controller.getSubCategoryDataBySubCategory);

// // // Get vendor subcategory data by vendor ID
// // router.get("/vendor/:vendor_id", controller.getVendorSubCategoryData);

// // module.exports = router;
// // Save vendor subcategory data
// module.exports = router;
const express = require("express");
const router = express.Router();
const controller = require("../controllers/vendorSubCategoryDataController");
const authenticateVendor = require("../middleware/authenticateVendor");
const upload = require("../config/multer");

// Save/update/delete vendor subcategory data (protected)
// Accept multipart/form-data with files
const mediaFields = [
  { name: "coverImage", maxCount: 1 },
  { name: "gallery", maxCount: 20 },
  { name: "brochurePdf", maxCount: 1 },
  { name: "videoThumbnail", maxCount: 1 },
  { name: "view360Pano", maxCount: 1 }
];

router.post("/", authenticateVendor(), upload.fields(mediaFields), controller.addSubCategoryData);
router.put("/:id", authenticateVendor(), upload.fields(mediaFields), controller.updateSubCategoryData);
router.delete("/:id", authenticateVendor(), controller.deleteSubCategoryData);

// Get all vendor subcategory data services
router.get("/", controller.getAllSubCategoryData);
router.get("/:id", controller.getSubCategoryDataById);

// Get all subcategory data grouped by subcategory
router.get("/grouped", controller.getSubCategoryDataGrouped);

// Get subcategory data by specific subcategory ID
router.get("/subcategory/:subcategory_id", controller.getSubCategoryDataBySubCategory);

// Get vendor subcategory data by vendor ID
router.get("/vendor/:vendor_id", controller.getVendorSubCategoryData);





module.exports = router;