const express = require("express");
const router = express.Router();
const vendorInboxController = require("../controllers/vendorInboxController");
const authenticateVendor = require("../middleware/authenticateVendor");

// Get inbox
router.get("/", authenticateVendor(), vendorInboxController.getVendorInbox);

// Mark as read
router.patch(
  "/:inboxId/read",
  authenticateVendor(),
  vendorInboxController.markAsRead
);

// Archive / Unarchive
router.patch(
  "/:inboxId/archive",
  authenticateVendor(),
  vendorInboxController.toggleArchive
);

router.patch(
  "/request/:requestId/status",
  authenticateVendor(),
  vendorInboxController.updateRequestStatus
);
module.exports = router;
