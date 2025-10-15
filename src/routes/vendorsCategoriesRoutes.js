const express = require("express");
const router = express.Router();

const VendorsCategoriesController = require("../controllers/vendorsCategoriesController");
const uploadHero = require("../middleware/upload"); // stores in uploads/hero-section

// List and filter by section via ?section=hero|vendors
router.get("/", VendorsCategoriesController.list);
router.get("/:id", VendorsCategoriesController.getById);

router.post(
    "/",
    uploadHero.single("image"),
    VendorsCategoriesController.create
);
router.put(
    "/:id",
    uploadHero.single("image"),
    VendorsCategoriesController.update
);
router.delete("/:id", VendorsCategoriesController.remove);

module.exports = router;
