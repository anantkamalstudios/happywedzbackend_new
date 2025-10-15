// const express = require('express');
// const router = express.Router();
// const HerosectionController = require('../controllers/herosectionController');
// const multer = require('multer');
// const upload = multer({ dest: 'uploads/herosection' });

// // POST with file upload
// router.post('/', upload.single('image'), HerosectionController.createHeroSection);

// // GET all
// router.get('/', HerosectionController.getHeroSections);

// // UPDATE with optional file
// router.put('/:id', upload.single('image'), HerosectionController.updateHeroSection);

// // DELETE
// router.delete('/:id', HerosectionController.deleteHeroSection);

// module.exports = router;
const express = require("express");
const router = express.Router();
const HerosectionController = require("../controllers/heroSectionController");
const upload = require("../middleware/upload");

// POST hero section with image
router.post("/", upload.single("image"), HerosectionController.createHeroSection);

// GET all hero sections
router.get("/", HerosectionController.getHeroSections);

// PUT / update hero section with optional new image
router.put("/:id", upload.single("image"), HerosectionController.updateHeroSection);

// DELETE hero section (soft delete)
router.delete("/:id", HerosectionController.deleteHeroSection);

module.exports = router;
