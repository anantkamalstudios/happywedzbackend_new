const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const authMiddleware = require("../middleware/authenticate");
const authenticateVendor = require("../middleware/authenticateVendor");
const upload = require("../config/multer");

// POST review for a vendor (User must be logged in)
router.post(
  "/:vendorId",
  authMiddleware(["user"]),
  upload.array("media", 5),
  reviewController.addReview
);

// GET all reviews for a vendor (Public)
router.get("/vendor/:vendorId", reviewController.getReviewsByVendor);

// GET average rating for a vendor (Public)
router.get("/vendor/:vendorId/average", reviewController.getAverageRating);

// GET reviews for the logged-in vendor (Vendor only)
router.get(
  "/my-reviews",
  authenticateVendor(),
  reviewController.getReviewsForMyVendor
);

// GET average rating for the logged-in vendor (Vendor only)
router.get(
  "/my-average-rating",
  authenticateVendor(),
  reviewController.getAverageRatingForMyVendor
);

// Vendor reply to a user's review
router.put(
  "/reply/:reviewId",
  authenticateVendor(),
  reviewController.replyToReview
);

module.exports = router;