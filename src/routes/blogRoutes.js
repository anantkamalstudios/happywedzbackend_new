// const express = require("express");
// const router = express.Router();
// const blogController = require("../controllers/blogController");

// // Hero
// router.post("/hero", blogController.createHero);

// // Post
// router.post("/post", blogController.createPost);

// // Common
// router.get("/", blogController.getAll);
// router.get("/:id", blogController.getById);
// router.put("/:id", blogController.update);
// router.delete("/:id", blogController.remove);

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const blogController = require("../controllers/blogController");
// const upload = require("../middleware/upload");

// // CRUD
// router.post("/", upload.single("image"), blogController.create);
// router.get("/", blogController.getAll);
// router.get("/:id", blogController.getById);
// router.put("/:id", upload.single("image"), blogController.update);
// router.delete("/:id", blogController.remove);

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const blogController = require("../controllers/blogController");

// // CRUD with uploadMiddleware
// router.post("/", blogController.uploadMiddleware, blogController.create);
// router.get("/", blogController.getAll);
// router.get("/:id", blogController.getById);
// router.put("/:id", blogController.uploadMiddleware, blogController.update);
// router.delete("/:id", blogController.remove);

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const blogController = require("../controllers/blogController");
// const blogUpload = require("../../src/middleware/blogUpload"); // 👈 multer middleware

// // Create Blog (Hero/Post)
// router.post("/", blogUpload, blogController.createBlog);

// // Read
// router.get("/", blogController.getAllBlogs);
// router.get("/:id", blogController.getBlogById);

// // Update
// router.put("/:id", blogUpload, blogController.updateBlog);

// // Delete
// router.delete("/:id", blogController.deleteBlog);

// module.exports = router;
const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");
const upload = require("../../src/middleware/blogUpload");

router.post("/", upload, blogController.createBlog); // single API for hero/post creation
router.get("/", blogController.getAllBlogs);
router.get("/:id", blogController.getBlogById);
router.put("/:id", upload, blogController.updateBlog); // update with optional image
router.delete("/:id", blogController.deleteBlog);

module.exports = router;
