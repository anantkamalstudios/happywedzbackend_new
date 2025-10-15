const express = require("express");
const router = express.Router();
const controller = require("../controllers/userInviteCardController");

// ✅ RESTful routes
router.post("/", controller.createUserInviteCard);
router.get("/all", controller.getUserInviteCards);
router.get("/:id", controller.getUserInviteCardById);
router.put("/:id", controller.updateUserInviteCard);
router.delete("/:id", controller.deleteUserInviteCard);
router.patch("/:id/download", controller.incrementDownloadCount);

module.exports = router;
