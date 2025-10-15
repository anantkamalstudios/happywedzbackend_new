const express = require("express");
const router = express.Router();
const faqAnswerController = require("../controllers/faqAnswerController");

router.post("/save", faqAnswerController.saveAnswers);
router.get("/:vendorId", faqAnswerController.getAnswersByVendor);

module.exports = router;