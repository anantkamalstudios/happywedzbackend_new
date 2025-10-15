// // const router = require("express").Router();
// // const { getHome } = require("../../controllers/home/adminController");

// // router.get("/", getHome);

// // module.exports = router;
// const express = require("express");
// const router = express.Router();
// const homeController = require("../../controllers/home/adminController");


// // List all items (GET /api/home/:model)
// router.get("/:model", homeController.list);

// // Get one by ID (GET /api/home/:model/:id)
// router.get("/:model/:id", homeController.get);

// // Create new item (POST /api/home/:model)
// router.post("/:model", homeController.create);

// // Update by ID (PUT /api/home/:model/:id)
// router.put("/:model/:id", homeController.update);

// // Delete by ID (DELETE /api/home/:model/:id)
// router.delete("/:model/:id", homeController.remove);

// module.exports = router;
const express = require("express");
const router = express.Router();
const homeController = require("../../controllers/home/homeController");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = path.join(__dirname, `../uploads/${req.params.model}`);
        fs.mkdirSync(uploadPath, { recursive: true }); // auto folder create
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

// Routes
router.get("/:model", homeController.list);
router.get("/:model/:id", homeController.get);
router.post("/:model", upload.single("image"), homeController.create);
router.put("/:model/:id", upload.single("image"), homeController.update);
router.delete("/:model/:id", homeController.remove);

module.exports = router;
