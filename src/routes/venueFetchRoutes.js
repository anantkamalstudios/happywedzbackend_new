const express = require("express");
const router = express.Router();
const venueController = require("../controllers/venueFetchController");

// Only GET venues that have subcategories
router.get("/", venueController.getVenuesWithSubcategories);
router.get("/:id", venueController.getVenueByIdWithSubcategories);

module.exports = router;
