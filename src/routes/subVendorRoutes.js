// const express = require("express");
// const router = express.Router();
// const SubVendorsController = require("../controllers/subVendorsController");
// const uploadSubvendor = require("../middleware/uploadSubvendor");

// router.get("/", SubVendorsController.list);
// router.get("/:id", SubVendorsController.getById);
// router.post(
//     "/",
//     uploadSubvendor.single("coverImage"),
//     SubVendorsController.create
// );
// router.put(
//     "/:id",
//     uploadSubvendor.single("coverImage"),
//     SubVendorsController.update
// );
// router.delete("/:id", SubVendorsController.remove);
// router.get("/filter", SubVendorsController.filterVendors);

// module.exports = router;
const express = require("express");
const router = express.Router();
const SubVendorsController = require("../controllers/subVendorsController");
const uploadSubvendor = require("../middleware/uploadSubvendor");

// List all vendors
router.get("/", SubVendorsController.list);

// ✅ filter route ko id ke upar rakho
router.get("/filter", SubVendorsController.filterVendors);

// Get vendor by ID
router.get("/:id", SubVendorsController.getById);

// Create vendor
router.post(
    "/",
    uploadSubvendor.single("coverImage"),
    SubVendorsController.create
);

// Update vendor
router.put(
    "/:id",
    uploadSubvendor.single("coverImage"),
    SubVendorsController.update
);

// Delete vendor
router.delete("/:id", SubVendorsController.remove);

module.exports = router;
