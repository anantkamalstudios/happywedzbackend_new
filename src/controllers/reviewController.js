"use strict";
const { Review, Vendor, User } = require("../models");

// ----------------------------- ADD REVIEW -----------------------------

const addReview = async (req, res) => {
  try {
    const user_id = req.user?.id;
    const vendor_id = req.params.vendorId;

    if (!user_id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: You must be logged in to post a review.",
      });
    }

    const {
      rating_quality,
      rating_responsiveness,
      rating_professionalism,
      rating_value,
      rating_flexibility,
      title,
      comment,
      happywedz_helped,
      guest_count,
      spent,
    } = req.body;

    // ✅ Validate required fields
    if (
      !vendor_id ||
      !rating_quality ||
      !rating_responsiveness ||
      !rating_professionalism ||
      !rating_value ||
      !rating_flexibility ||
      !title ||
      title.length < 10
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing or invalid required fields.",
      });
    }

    // ✅ Convert ratings to numbers
    const ratings = [
      Number(rating_quality),
      Number(rating_responsiveness),
      Number(rating_professionalism),
      Number(rating_value),
      Number(rating_flexibility),
    ];

    // ✅ Check ratings between 1 and 5
    if (ratings.some((r) => isNaN(r) || r < 1 || r > 5)) {
      return res.status(400).json({
        success: false,
        message: "Each rating must be a number between 1 and 5.",
      });
    }

    // ✅ Check vendor exists
    const vendor = await Vendor.findByPk(vendor_id);
    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found.",
      });
    }

    // ✅ Prevent duplicate review by same user
    const existingReview = await Review.findOne({
      where: { user_id, vendor_id },
    });
    if (existingReview) {
      return res.status(409).json({
        success: false,
        message: "You have already submitted a review for this vendor.",
      });
    }

    // ✅ Handle uploaded media (local uploads)
    let mediaUrls = [];
    if (req.files && req.files.length > 0) {
      mediaUrls = req.files.map((file) => `/uploads/${file.filename}`);
    }

    // ✅ Create the new review
    const review = await Review.create({
      user_id,
      vendor_id,
      rating_quality,
      rating_responsiveness,
      rating_professionalism,
      rating_value,
      rating_flexibility,
      title,
      comment,
      happywedz_helped: happywedz_helped === "yes",
      guest_count: guest_count || null,
      spent: spent || null,
      media: mediaUrls,
    });

    return res.status(201).json({
      success: true,
      message: "Review added successfully.",
      review,
    });
  } catch (err) {
    console.error("Error adding review:", err);
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

// ----------------------------- GET REVIEWS BY VENDOR -----------------------------
const getReviewsByVendor = async (req, res) => {
  try {
    const vendor_id = req.params.vendorId;

    const reviews = await Review.findAll({
      where: { vendor_id },
      include: [{ model: User, as: "user", attributes: ["id", "name"] }],
      order: [["created_at", "DESC"]],
    });

    return res.json({ success: true, reviews });
  } catch (err) {
    console.error("Error fetching reviews:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

// ----------------------------- GET AVERAGE RATING -----------------------------
const getAverageRating = async (req, res) => {
  try {
    const vendor_id = req.params.vendorId;

    const reviews = await Review.findAll({ where: { vendor_id } });
    if (reviews.length === 0)
      return res.json({ success: true, averageRating: "0.0" });

    const avg =
      reviews.reduce((sum, r) => {
        const total =
          r.rating_quality +
          r.rating_responsiveness +
          r.rating_professionalism +
          r.rating_value +
          r.rating_flexibility;
        return sum + total / 5;
      }, 0) / reviews.length;

    return res.json({
      success: true,
      averageRating: avg.toFixed(1),
      totalReviews: reviews.length,
    });
  } catch (err) {
    console.error("Error calculating average rating:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

// ----------------------------- GET REVIEWS FOR LOGGED-IN VENDOR -----------------------------
const getReviewsForMyVendor = async (req, res) => {
  try {
    const vendor_id = req.vendor?.id;
    if (!vendor_id) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Vendor not found." });
    }

    const reviews = await Review.findAll({
      where: { vendor_id },
      include: [{ model: User, as: "user", attributes: ["id", "name"] }],
      order: [["created_at", "DESC"]],
    });

    return res.json({ success: true, reviews });
  } catch (err) {
    console.error("Error fetching vendor's reviews:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

// ----------------------------- GET AVERAGE RATING FOR LOGGED-IN VENDOR -----------------------------
const getAverageRatingForMyVendor = async (req, res) => {
  try {
    const vendor_id = req.vendor?.id;
    if (!vendor_id) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized: Vendor not found." });
    }

    const reviews = await Review.findAll({ where: { vendor_id } });
    if (reviews.length === 0)
      return res.json({ success: true, averageRating: "0.0" });

    const avg =
      reviews.reduce((sum, r) => {
        const total =
          r.rating_quality +
          r.rating_responsiveness +
          r.rating_professionalism +
          r.rating_value +
          r.rating_flexibility;
        return sum + total / 5;
      }, 0) / reviews.length;

    return res.json({
      success: true,
      averageRating: avg.toFixed(1),
      totalReviews: reviews.length,
    });
  } catch (err) {
    console.error("Error calculating vendor average rating:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

// ----------------------------- REPLY TO REVIEW -----------------------------
const replyToReview = async (req, res) => {
  try {
    const vendor_id = req.vendor?.id;
    const { reviewId } = req.params;
    const { vendor_reply } = req.body;

    if (!vendor_id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Vendor not found.",
      });
    }

    if (!vendor_reply) {
      return res.status(400).json({
        success: false,
        message: "Reply message is required.",
      });
    }

    const review = await Review.findOne({ where: { id: reviewId, vendor_id } });
    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found or does not belong to this vendor.",
      });
    }

    review.vendor_reply = vendor_reply;
    await review.save();

    return res.json({
      success: true,
      message: "Reply added successfully.",
      review,
    });
  } catch (err) {
    console.error("Error replying to review:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------------------------------------------------------------
module.exports = {
  addReview,
  getReviewsByVendor,
  getAverageRating,
  getReviewsForMyVendor,
  getAverageRatingForMyVendor,
  replyToReview,
};