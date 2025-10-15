// routes/blogRoutes.js
const express = require("express");
const router = express.Router();
const upload = require("../middleware/multerConfig");
const controller = require("../controllers/blogdeatilsController");

router.post("/create", upload.array("images", 10), controller.createBlog);
router.get("/all", controller.getAllBlogs);
router.get("/:id", controller.getBlogById);
router.put("/:id", upload.array("images"), controller.updateBlog);
router.delete("/:id",controller.deleteBlog);

module.exports = router;












// // module.exports = router;
// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/multerConfig"); // multer setup: upload.array(...) etc.
// const controller = require("../controllers/blogdeatilsController");

// router.post("/create", upload.array("images", 10), controller.createBlog);
// router.get("/all", controller.getAllBlogs);
// router.get("/:id", controller.getBlogById);

// module.exports = router;
