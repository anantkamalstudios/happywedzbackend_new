const express = require("express");
const router = express.Router();
const subCatController = require("../controllers/vendorSubCategoryController");

// Admin only in future (use middleware)
router.post("/", subCatController.createSubCategory);
router.get("/", subCatController.getSubCategories);
router.put("/:id", subCatController.updateSubCategory);
router.get("/type/:vendorTypeId", subCatController.getSubCategoriesByType);
router.delete("/:id", subCatController.deleteSubCategory);

module.exports = router;
