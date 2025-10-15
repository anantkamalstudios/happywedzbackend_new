const express = require("express");
const router = express.Router();
const photographyCategoryController = require("../controllers/photographyCategoryController");

router.post("/", photographyCategoryController.createCategory);
router.get("/", photographyCategoryController.getCategories);
router.get("/type/:typeId", photographyCategoryController.getCategoriesByType);
router.put("/:id", photographyCategoryController.updateCategory);
router.delete("/:id", photographyCategoryController.deleteCategory);

module.exports = router;
