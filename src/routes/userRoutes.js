
// const express = require("express");
// const router = express.Router();
// const userController = require("../controllers/usercontroller");


// // Auth
// router.post("/register", userController.register);
// router.post("/login", userController.login);
// router.post("/login-otp", userController.loginWithOTP);
// router.post("/google-login", userController.googleAuth);
// router.get("/dashboard", userController);

// // CRUD
// router.get("/", userController.getAllUsers);
// router.get("/:id", userController.getUserById);
// router.put("/:id", userController.updateUser);
// router.delete("/:id", userController.softDeleteUser);

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const userController = require("../controllers/usercontroller");

// // ---------- AUTH ROUTES ----------
// // Register
// router.post("/register", userController.register);

// // Login with email/password
// router.post("/login", userController.login);

// // Login with OTP
// router.post("/login-otp", userController.loginWithOTP);

// // Google login
// router.post("/google-login", userController.googleAuth);

// // ---------- DASHBOARD (Protected) ----------
// router.get("/dashboard", userController.dashboard);

// // ---------- CRUD ROUTES ----------
// router.get("/", userController.getAllUsers);        // Get all users
// router.get("/:id", userController.getUserById);    // Get single user by ID
// router.put("/:id", userController.updateUser);     // Update user by ID
// router.delete("/:id", userController.softDeleteUser); // Soft delete user by ID

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const userController = require("../controllers/usercontroller");
// const upload = require("../middleware/uploadUser"); // multer middleware for profile/cover image

// // User registration
// router.post("/register", upload.fields([{ name: "profileImage" }, { name: "coverImage" }]), userController.register);

// // Login with email/password
// router.post("/login", userController.login);

// // Login with OTP
// router.post("/login-otp", userController.loginWithOTP);

// // Google Login
// router.post("/google-auth", userController.googleAuth);

// // Get all users
// router.get("/", userController.getAllUsers);

// // Get user by ID
// router.get("/:id", userController.getUserById);

// // Update user
// router.put("/:id", upload.fields([{ name: "profileImage" }, { name: "coverImage" }]), userController.updateUser);

// // Soft delete
// router.delete("/:id", userController.softDeleteUser);

// module.exports = router;
// src/routes/userRoutes.js
const express = require("express");
const router = express.Router();
const userController = require("../controllers/usercontroller");

router.post("/register", userController.register);
router.post("/login", userController.login);
router.post("/login-otp", userController.loginWithOTP);
router.post("/google-auth", userController.googleAuth);
router.post("/forgot-password", userController.forgotPassword);
router.post("/reset-password", userController.resetPassword);


router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.softDeleteUser);

// protected dashboard example
router.get("/dashboard", userController.dashboard);

module.exports = router;
