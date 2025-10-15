const express = require("express");
const router = express.Router();
const cardPurchaseController = require("../controllers/cardPurchaseController");

router.post("/purchases", cardPurchaseController.createPurchase);
router.put("/purchases/:id", cardPurchaseController.updatePaymentStatus);
router.get("/purchases", cardPurchaseController.getUserPurchases);
router.get("/purchases/:id", cardPurchaseController.getPurchaseById);
router.get(
  "/purchases/check/:userCardId",
  cardPurchaseController.checkPurchaseStatus
);

module.exports = router;
