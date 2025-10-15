// const router = require("express").Router();
// const ctrl = require("../../controllers/home/adminController");

// // Example: /api/admin/hero , /api/admin/about , /api/admin/category ...
// router.get("/:model", ctrl.list);
// router.get("/:model/:id", ctrl.get);
// router.post("/:model", ctrl.create);
// router.put("/:model/:id", ctrl.update);
// router.delete("/:model/:id", ctrl.remove);

// module.exports = router;
const express = require("express");
const router = express.Router();
const crudController = require("../../controllers/home/adminController");
const upload = require("../../middleware/upload");


// Generic CRUD routes
router.get("/:model", crudController.list);
router.get("/:model/:id", crudController.get);
router.post("/:model", crudController.create);
router.put("/:model/:id", crudController.update);
router.delete("/:model/:id", crudController.remove);

// ✅ Add image upload for create + update
router.post("/:model", upload.single("image"), crudController.create);
router.put("/:model/:id", upload.single("image"), crudController.update);



module.exports = router;
