
// const express = require("express");
// const multer = require("multer");
// const path = require("path");
// const productController = require("../controllers/productController");
// const userImageController = require("../controllers/userImageController");

// const router = express.Router();

// // Multer config: store files in /uploads
// const upload = multer({ dest: path.join(__dirname, "../../uploads/") });

// // ----- FILTER API -----
// // Must be before dynamic routes
// router.get("/filter", productController.filterProducts);

// // ----- Product CRUD -----
// router.post("/", upload.single("product_image"), productController.createProduct);
// router.get("/", productController.getProducts);
// router.get("/:id", productController.getProduct);        // dynamic route LAST
// router.put("/:id", upload.single("product_image"), productController.updateProduct);
// router.delete("/:id", productController.deleteProduct);

// // ----- User Images -----
// router.post("/user-images", upload.single("image"), userImageController.uploadImage);
// router.post("/user-images/link", userImageController.linkImageToProduct);

// module.exports = router;
// const express = require("express");
// const multer = require("multer");
// const path = require("path");
// const productController = require("../controllers/productController");
// const userImageController = require("../controllers/userImageController");

// const router = express.Router();

// // Multer config for uploads
// const upload = multer({ dest: path.join(__dirname, "../../uploads/") });

// // -------- FILTER ROUTE (STATIC, FIRST) --------
// router.get("/filter", productController.filterProducts);

// // -------- PRODUCT CRUD --------
// router.post("/", upload.single("product_image"), productController.createProduct);
// router.get("/", productController.getProducts);
// router.get("/:id", productController.getProduct);
// router.put("/:id", upload.single("product_image"), productController.updateProduct);
// router.delete("/:id", productController.deleteProduct);

// // -------- USER IMAGE ROUTES --------
// router.post("/user-images", upload.single("image"), userImageController.uploadImage);
// router.post("/user-images/link", userImageController.linkImageToProduct);

// module.exports = router;

const express = require("express");
const multer = require("multer");
const path = require("path");
const productController = require("../controllers/productController");

const router = express.Router();
const upload = multer({ dest: path.join(__dirname, "../../uploads/") });

// Filter route must be FIRST
router.get("/filter", productController.filterProducts);

// CRUD routes
router.post("/", upload.single("product_image"), productController.createProduct);
router.get("/", productController.getProducts);
router.get("/:id", productController.getProduct);
router.put("/:id", upload.single("product_image"), productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

module.exports = router;

// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const productsController = require("../controllers/productsController");

// const upload = multer(); // memory storage

// router.post("/", upload.single("product_real_image"), productsController.createProduct);
// router.get("/", productsController.getAllProducts);
// router.get("/filter", productsController.filterProducts);
// router.get("/:id", productsController.getProductById);
// router.delete("/:id", productsController.deleteProduct);

// module.exports = router;
