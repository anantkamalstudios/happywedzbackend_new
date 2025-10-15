// // const express = require("express");
// // const router = express.Router();
// // const resetPasswordController = require("../controllers/resetPasswordController");

// // // Example routes
// // router.post("/reset-password", resetPasswordController.resetPassword);
// // router.post("/reset-password/verify", resetPasswordController.verifyToken);
// // router.post("/reset-password/update", resetPasswordController.updatePassword);

// // module.exports = router;
// const express = require("express");
// const router = express.Router();
// const authController = require("../controllers/authController");

// // Request password reset
// router.post("/forgot-password", authController.forgotPassword);

// // Reset password using token
// router.post("/reset-password", authController.resetPassword);

// module.exports = router;
const express = require("express");
const router = express.Router();
const resetPasswordController = require("../controllers/resetPasswordController");

router.post("/forgot-password", resetPasswordController.forgotPassword);
router.post("/reset-password", resetPasswordController.resetPassword);

module.exports = router;
