
// const router = require("express").Router();
// const ctrl = require("../controllers/requestPricingController");
// const authMiddleware = require("../middleware/authenticate");
// const authenticateVendor = require("../middleware/authenticateVendor");

// // -------------------- USER ROUTES --------------------
// router.post("/", authMiddleware(["user"]), ctrl.createRequest);
// router.post(
//   "/accept/:requestId",
//   authMiddleware(["user"]),
//   ctrl.acceptQuotation
// );
// router.post(
//   "/razorpay/order",
//   authMiddleware(["user"]),
//   ctrl.createRazorpayOrder
// );
// router.post("/razorpay/confirm", authMiddleware(["user"]), ctrl.confirmPayment);
// router.get("/user/dashboard", authMiddleware(["user"]), ctrl.getUserBookings);

// // -------------------- VENDOR ROUTES --------------------
// router.get(
//   "/vendor/dashboard",
//   authenticateVendor(),
//   ctrl.getVendorLeads
// );
// router.post(
//   "/requests/:requestId/quotation",
//   authenticateVendor(),
//   ctrl.sendQuotation
// );

// // -------------------- ADMIN ROUTES --------------------
// router.get("/admin/dashboard", authMiddleware(["admin"]), ctrl.getAdminLeads);

// // -------------------- COMMON ROUTES --------------------
// router.get("/all", authMiddleware(["admin", "vendor"]), ctrl.getRequests);

// module.exports = router;
const router = require("express").Router();
const ctrl = require("../controllers/requestPricingController");
const authMiddleware = require("../middleware/authenticate");
const authenticateVendor = require("../middleware/authenticateVendor");

// -------------------- USER ROUTES --------------------
router.post("/", authMiddleware(["user"]), ctrl.createRequest);
router.post(
  "/accept/:requestId",
  authMiddleware(["user"]),
  ctrl.acceptQuotation
);
router.post(
  "/razorpay/order",
  authMiddleware(["user"]),
  ctrl.createRazorpayOrder
);
router.post("/razorpay/confirm", authMiddleware(["user"]), ctrl.confirmPayment);
router.get("/user/dashboard", authMiddleware(["user"]), ctrl.getUserBookings);

// -------------------- VENDOR ROUTES --------------------
router.get("/vendor/dashboard", authenticateVendor(), ctrl.getVendorLeads);
router.post(
  "/requests/:requestId/quotation",
  authenticateVendor(),
  ctrl.sendQuotation
);
router.get(
  "/user/quotations",
  authMiddleware(["user"]),
  ctrl.getUserQuotations
);
// -------------------- ADMIN ROUTES --------------------
router.get("/admin/dashboard", authMiddleware(["admin"]), ctrl.getAdminLeads);

// -------------------- COMMON ROUTES --------------------
router.get("/all", ctrl.getRequests);

module.exports = router;