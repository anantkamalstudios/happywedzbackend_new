// const express = require('express');
// const router = express.Router();
// const faqCtrl = require('../controllers/faqController');

// // create by type or navbarId
// router.post('/', faqCtrl.createFaq);

// // get all (optional query ?navbarId=1)
// router.get('/', faqCtrl.getAllFaqs);

// // get by type (route)
// router.get('/:type', faqCtrl.getFaqsByType);

// // get by id (alternative route to avoid clash with type)
// router.get('/id/:id', faqCtrl.getFaqById);

// // update
// router.put('/:id', faqCtrl.updateFaq);

// // soft delete
// router.delete('/:id', faqCtrl.deleteFaq);

// // hard delete (optional)
// router.delete('/:id/hard', faqCtrl.hardDeleteFaq);

// module.exports = router;
const express = require("express");
const router = express.Router();
const FaqController = require("../controllers/faqController");

// --- Routes ---
// Use function reference, no parentheses
router.post("/", FaqController.createFaq);       // Create
router.get("/", FaqController.getFaqs);         // Get all
router.get("/:id", FaqController.getFaqById);   // Get by ID
router.put("/:id", FaqController.updateFaq);    // Update
router.delete("/:id", FaqController.deleteFaq);// Soft delete

module.exports = router;
