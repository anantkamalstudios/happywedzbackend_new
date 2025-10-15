const express = require("express");
const router = express.Router();
const twosoulController = require("../controllers/twosoulController");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

// -------------------- Multer upload --------------------
const uploadDir = "uploads/twosoul";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// -------------------- Category routes --------------------
router.post("/category", twosoulController.createCategory);
router.get("/categories", twosoulController.getCategories);
router.get("/category/:id", twosoulController.getCategoryById);
router.put("/category/:id", twosoulController.updateCategory);
router.delete("/category/:id", twosoulController.deleteCategory);

// -------------------- TwoSoul routes --------------------
router.post("/", upload.array("images", 5), twosoulController.createTwoSoul);
router.get("/", twosoulController.getTwoSouls);
router.get("/:id", twosoulController.getTwoSoulById);
router.put("/:id", upload.array("images", 5), twosoulController.updateTwoSoul);
router.delete("/:id", twosoulController.deleteTwoSoul);
router.get("/type/:type", twosoulController.getTwoSoulsByCategoryType);

module.exports = router;
