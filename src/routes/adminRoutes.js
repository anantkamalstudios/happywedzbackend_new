
// const express = require("express");
// const router = express.Router();
// const adminController = require("../controllers/adminController");

// // Admin Auth
// router.post("/register", adminController.registerAdmin);
// router.post("/login", adminController.loginAdmin);
// router.post("/login/otp", adminController.loginAdminWithOTP);
// router.post("/login/google", adminController.googleAuthAdmin);

// // Admin CRUD
// router.get("/", adminController.getAllAdmins);
// router.get("/:id", adminController.getAdminById);
// router.put("/:id", adminController.updateAdmin);
// router.delete("/:id", adminController.softDeleteAdmin);

// // Vendor Requests
// router.get("/vendor-requests", adminController.getAllVendorRequests);
// router.put("/vendor/:vendorId/status", adminController.updateVendorStatus);

// // User Requests
// router.put("/user/:userId/status", adminController.updateUserStatus);

// // Blogs
// router.get("/blogs", adminController.getAllBlogs);
// router.put("/blog/:blogId/status", adminController.updateBlogStatus);

// // RealWedding
// router.get("/realweddings", adminController.getAllRealWeddings);
// router.put("/realwedding/:weddingId/status", adminController.updateRealWeddingStatus);



// src/routes/adminRoutes.js
const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const authenticate = require("../middleware/authenticate"); // your auth middleware



router.post("/register", adminController.registerAdmin);
router.post("/login", adminController.loginAdmin);
// ------------------------
// ADMIN AUTH
// ------------------------
// router.post("/register", adminController.registerAdmin);
// router.post("/login", adminController.loginAdmin);
// router.post("/login-otp", adminController.loginAdminWithOTP);
// router.post("/google-auth", adminController.googleAuthAdmin);

// // ------------------------
// // ADMIN CRUD
// // ------------------------
// router.get("/", authenticate, adminController.getAllAdmins);
// router.get("/:id", authenticate, adminController.getAdminById);
// router.put("/:id", authenticate, adminController.updateAdmin);
// router.put("/:id/soft-delete", authenticate, adminController.softDeleteAdmin);

// // ------------------------
// // VENDOR REQUESTS
// // ------------------------
// router.get("/vendor-requests", authenticate, adminController.getAllVendorRequests);
// router.put("/vendor/:vendorId/status", authenticate, adminController.updateVendorStatus);

// // ------------------------
// // USER APPROVAL
// // ------------------------
// router.put("/user/:userId/status", authenticate, adminController.updateUserStatus);

// // ------------------------
// // BLOG MANAGEMENT
// // ------------------------
// router.get("/blogs", authenticate, adminController.getAllBlogs);
// router.put("/blog/:blogId/status", authenticate, adminController.updateBlogStatus);

// // ------------------------
// // REAL WEDDING MANAGEMENT
// // ------------------------
// // router.get("/realweddings", authenticate, adminController.getAllRealWeddings);
// // router.put("/realweddings/:weddingId/status", authenticate, adminController.updateRealWeddingStatus);
// router.get("/realweddings", authenticate, adminController.getAllRealWeddings);

// // Admin updates wedding status
// router.put("/realweddings/:weddingId/status", authenticate, adminController.updateRealWeddingStatus);

module.exports = router;









