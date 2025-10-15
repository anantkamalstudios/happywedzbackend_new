const express = require("express");
const router = express.Router();
const vendorFilterController = require("../controllers/vendorFilterController");

// A flexible route to filter vendors by city, type, subcategory, etc.
// Example Usage:
// GET /filter/vendors?city=Pune
// GET /filter/vendors?vendorType=Venues
// GET /filter/vendors?city=Pune&vendorType=Venues&subCategory=Banquet Halls
router.get("/vendors", vendorFilterController.filterVendors);

module.exports = router;
