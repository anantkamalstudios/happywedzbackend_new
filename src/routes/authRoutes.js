// const express = require("express");
// const router = express.Router();
// const authController = require("../controllers/authController");


// // POST /api/auth/register
// router.post("/register", authController.register);
// router.post("/login", authController.login);
// router.post("/send-otp", authController.sendOtp);
// router.post("/verify-otp", authController.verifyOtp);
// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const adminController = require("../controllers/authController");
// const authMiddleware = require("../middleware/authenticate");

// // Admin register/login
// router.post("/register", adminController.register);
// router.post("/login", adminController.login);

// // Vendors
// router.get("/vendors", authMiddleware, adminController.getVendors);
// router.patch("/vendor/:id/status", authMiddleware, adminController.updateVendorStatus);

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const authMiddleware = require("../middleware/authenticate");
// const userController = require("../controllers/usercontroller");

// router.post("/register", userController.register);
// router.post("/login", userController.login);
// router.post("/send-otp", userController.sendOtp);
// router.post("/verify-otp", userController.verifyOtp);

// // Protected route
// router.post("/message/vendor", authMiddleware, userController.sendMessageToVendor);

// module.exports = router;
// const router = require('express').Router();
// const ctrl = require('../controllers/authController');
// router.post('/register', ctrl.register);
// router.post('/login', ctrl.login);
// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const userController = require("../controllers/usercontroller");
// const authMiddleware = require("../middleware/authenticate");

// // AUTH
// router.post("/register", userController.register);
// router.post("/login", userController.login);
// router.post("/google-login", userController.googleLogin);
// router.post("/send-otp", userController.sendOtp);
// router.post("/verify-otp", userController.verifyOtp);

// // CRUD (protected)
// router.get("/", authMiddleware, userController.getAllUsers);
// router.get("/:id", authMiddleware, userController.getUserById);
// router.put("/:id", authMiddleware, userController.updateUser);
// router.delete("/:id", authMiddleware, userController.deleteUser);

// module.exports = router;
// const express = require('express');
// const passport = require('passport');
// const { registerUser, loginUser, sendOtp, verifyOtp, googleCallback } = require('../controllers/authController');
// const router = express.Router();

// router.post('/register', registerUser);
// router.post('/login', loginUser);
// router.post('/otp/send', sendOtp);
// router.post('/otp/verify', verifyOtp);

// router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
// router.get('/google/callback', passport.authenticate('google', { session: false }), googleCallback);

// module.exports = router;
// const express = require('express');
// const router = express.Router();
// const authController = require('../controllers/authController');
// const verifyCaptcha = require('../middleware/verifyCaptcha');

// // Registration
// router.post('/register', verifyCaptcha, authController.register);

// // Email/password login
// router.post('/login', authController.login);

// // Google login
// router.post('/google-login', authController.googleLogin);

// // OTP
// router.post('/send-otp', authController.sendOtp);
// router.post('/verify-otp', authController.verifyOtp);


// module.exports = router;
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/', adminController.getAllAdmins);
router.get('/:id', adminController.getAdminById);
router.put('/:id', adminController.updateAdmin);
router.delete('/:id', adminController.deleteAdmin);

module.exports = router;
