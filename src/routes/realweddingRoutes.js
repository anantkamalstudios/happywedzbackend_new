


// const express = require("express");
// const router = express.Router();
// const realWeddingController = require("../controllers/realWeddingController");
// const { createUploader } = require("../middleware/realweddingupload");
// const authenticate = require("../middleware/authenticate");

// const uploadImages = createUploader("realwedding/images", ["image/*"], 20);
// const uploadVideos = createUploader("realwedding/videos", ["video/*"], 5);

// // Public route to view all published real weddings
// router.get("/public", realWeddingController.getPublicRealWeddings);

// // Public route to view a single published real wedding by ID
// router.get("/public/:id", realWeddingController.getRealWeddingById);

// // User: Create blog
// router.post(
//   "/",
//   authenticate(),
//   uploadImages,
//   realWeddingController.createRealWedding
// );

// // User: See their own submitted blogs
// router.get("/my", authenticate(), realWeddingController.getMyRealWeddings);

// // Admin: Get all real weddings (pending, published, etc.)
// router.get("/", authenticate(["admin"]), realWeddingController.getAllRealWeddings);

// // Admin: Update the status of a blog (e.g., to 'Published')
// router.put("/:id/status", authenticate(["admin"]), realWeddingController.updateStatus);

// // User/Admin: Update a blog's content
// router.put(
//   "/:id",
//   authenticate(["user", "admin"]),
//   uploadImages,
//   realWeddingController.updateRealWedding
// );
// // Add delete later if needed

// module.exports = router;


// const express = require('express');
// const { createWedding, getPublishedWeddings, updateStatus, deleteWedding } = require('../controllers/weddingController');
// const { authMiddleware } = require('../middleware/authenticate');
// const router = express.Router();

// router.post('/', authMiddleware, createWedding);
// router.get('/', getPublishedWeddings);
// router.patch('/:id/status', authMiddleware, updateStatus);
// router.delete('/:id', authMiddleware, deleteWedding);

// module.exports = router;

// const express = require('express');
// const router = express.Router();

// // Controller functions
// const {
//   createWedding,
//   getPublishedWeddings,
//   updateStatus,
//   deleteWedding
// } = require('../controllers/weddingController');

// // Authentication middleware
// const authenticate = require('../middleware/authenticate');

// // ------------------ Routes ------------------

// // 1️⃣ Create a wedding (only users can post)
// router.post('/', authenticate(['user']), createWedding);

// // 2️⃣ Get all published weddings (public, no auth required)
// router.get('/', getPublishedWeddings);

// // 3️⃣ Admin updates wedding status
// router.patch('/:id/status', authenticate(['admin']), updateStatus);

// // 4️⃣ Admin deletes a wedding
// router.delete('/:id', authenticate(['admin']), deleteWedding);

// module.exports = router;
const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const realWeddingController = require('../controllers/weddingController');

router.post(
  '/',
  authenticate(['user']),              
  realWeddingController.uploadFiles,  
  realWeddingController.createWedding 
);

router.get('/', realWeddingController.getWeddings);

router.patch(
  '/:id/status',
  authenticate(['admin']),              
  realWeddingController.updateWeddingStatus
);

router.delete(
  '/:id',
  authenticate(['admin']),              
  realWeddingController.deleteWedding
);

module.exports = router;
