const express = require("express");
const router = express.Router();

const VenuesCategoriesController = require("../controllers/VenuesCategoriesController");
const uploadHero = require("../middleware/upload");

router.get("/", VenuesCategoriesController.list);
router.get("/:id", VenuesCategoriesController.getById);
router.post("/", uploadHero.single("image"), VenuesCategoriesController.create);
router.put(
    "/:id",
    uploadHero.single("image"),
    VenuesCategoriesController.update
);
router.delete("/:id", VenuesCategoriesController.remove);

module.exports = router;
// const express = require("express");
// const router = express.Router();
// const VenuesCategoriesController = require("../controllers/VenuesCategoriesController");
// const multer = require("multer");

// // Destination folder
// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, "uploads/hero-section/");
//     },
//     filename: function (req, file, cb) {
//         cb(null, Date.now() + "-" + file.originalname);
//     }
// });
// const upload = multer({ storage });

// // Routes
// router.post("/", upload.single("image"), VenuesCategoriesController.create);
// router.put("/:id", upload.single("image"), VenuesCategoriesController.update);
// router.get("/", VenuesCategoriesController.list);
// router.get("/:id", VenuesCategoriesController.getById);
// router.delete("/:id", VenuesCategoriesController.remove);

// module.exports = router;
