// const multer = require("multer");
// const ctrl = require("../controllers/heroController");

// const storage = multer.diskStorage({
//     destination: "uploads/",
//     filename: (_req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
// });

// const upload = multer({ storage });

// router.post("/", upload.single("image"), ctrl.createHero);
// router.get("/", ctrl.getHeroes);
// router.put("/:id", upload.single("image"), ctrl.updateHero);
// router.delete("/:id", ctrl.deleteHero);

// module.exports = router;
const express = require("express");
const router = express.Router();
const heroController = require("../controllers/heroController");

router.post("/", heroController.createHero);
router.get("/", heroController.getHeroes);

module.exports = router;
