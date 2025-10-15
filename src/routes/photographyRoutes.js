
// const express = require('express');
// const router = express.Router();
// const photographyController = require('../controllers/photographyController');

// router.post('/', photographyController.createPhoto);
// router.put('/:id', photographyController.updatePhoto);

// router.get('/', photographyController.getAllPhotos);
// router.get('/:id', photographyController.getPhotoById);
// router.delete('/:id', photographyController.deletePhoto);

// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const photographyController = require("../controllers/photographyController");
// const upload = require("../middleware/multerConfigPhotography");

// // ✅ Create Photography (with multiple files)
// router.post(
//   "/",
//   upload.fields([
//     { name: "thumbnails", maxCount: 25 },
//     { name: "images", maxCount: 25 },
//   ]),
//   photographyController.createPhotography
// );

// // ✅ Get all Photography
// router.get("/", photographyController.getAllPhotography);

// // ✅ Get single Photography
// router.get("/:id", photographyController.getPhotographyById);

// // ✅ Delete Photography
// router.delete("/:id", photographyController.deletePhotography);

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/multerConfig");
// const { createPhotography } = require("../controllers/photographyController");

// // multiple fields
// router.post(
//   "/photography",
//   upload.fields([
//     { name: "images", maxCount: 25 },
//     { name: "thumbnails", maxCount: 25 },
//   ]),
//   createPhotography
// );

// module.exports = router;

const express = require("express");
const router = express.Router();
const upload = require("../middleware/multerConfig");
const {
  createPhotography,
  getAllPhotography,
  getPhotographyById,
  getFilteredPhotography,
  updatePhotography,
  deletePhotography,
  
} = require("../controllers/photographyController");

// ✅ Create photography (with multiple files)
router.post(
  "/photography",
  upload.fields([
    { name: "images", maxCount: 25 },
    { name: "thumbnails", maxCount: 25 },
  ]),
  createPhotography
);

// ✅ CRUD operations
router.get("/photography", getAllPhotography);
router.get("/photography/:id", getPhotographyById);
router.get("/filter", getFilteredPhotography);
router.put(
  "/photography/:id",
  upload.fields([
    { name: "images", maxCount: 25 },
    { name: "thumbnails", maxCount: 25 },
  ]),
  updatePhotography
);
router.delete("/photography/:id", deletePhotography);

module.exports = router;

