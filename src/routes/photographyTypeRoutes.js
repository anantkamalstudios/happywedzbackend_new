// const express = require("express");
// const router = express.Router();
// const multer = require("../config/multer");
// const photographyTypeController = require("../controllers/photographyTypeController");

// router.post("/", multer.single("hero_image"), photographyTypeController.createType);
// router.get("/", photographyTypeController.getTypes);
// router.get("/with-categories", photographyTypeController.getTypesWithCategories);
// router.get("/:id", photographyTypeController.getTypeById);
// router.put("/:id", multer.single("hero_image"), photographyTypeController.updateType);
// router.delete("/:id", photographyTypeController.deleteType);

// module.exports = router;
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const photographyTypeController = require("../controllers/photographyTypeController");

// --- Multer Storage Configuration for Photography Types ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../../uploads');
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

router.post("/", upload.single("hero_image"), photographyTypeController.createType);
router.get("/", photographyTypeController.getTypes);
router.get("/with-categories", photographyTypeController.getTypesWithCategories);
router.get("/:id", photographyTypeController.getTypeById);
router.put("/:id", upload.single("hero_image"), photographyTypeController.updateType);
router.delete("/:id", photographyTypeController.deleteType);

module.exports = router;
