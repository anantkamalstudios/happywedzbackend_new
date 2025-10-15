// const express = require('express');
// const router = express.Router();
// const auth = require('../middleware/authenticate');
// const quotationController = require('../controllers/quotationController');

// // User requests quotation
// router.post('/request', auth('user'), quotationController.createQuotation);

// // Vendor replies
// router.post('/reply', auth('vendor'), quotationController.vendorReplyQuotation);

// // List for vendor
// router.get('/vendor', auth('vendor'), quotationController.listQuotationsForVendor);

// // List for user
// router.get('/user', auth('user'), quotationController.listQuotationsForUser);

// // Get single
// router.get('/:id', auth(), quotationController.getQuotation);

// module.exports = router;
// const express = require('express');
// const router = express.Router();
// const quotationController = require('../controllers/quotationController');
// const auth = require('../middleware/authenticate');

// // Vendor sends quotation
// router.post('/create', auth('vendor'), quotationController.createQuotation);

// // User lists quotations
// router.get('/user', auth('user'), quotationController.listUserQuotations);

// // Vendor lists own quotations
// router.get('/vendor', auth('vendor'), quotationController.listVendorQuotations);

// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const authMiddleware = require('../middleware/authenticate');
// // const vendorController = require("../controllers/vendorController");
// // const { sendQuotation, replyQuotation } = require('../controllers/quotationController');
// const { sendQuotation } = require('../controllers/quotationController');
// const quotationController = require('../controllers/quotationController');
// const vendorController = require("../controllers/vendorController");

// // Vendor auth
// router.post("/register", vendorController.register);
// router.post("/login", vendorController.login);

// // Quotation routes
// router.post('/vendor/reply', authMiddleware, quotationController.replyQuotation);
// // router.post('/send-quotation', authMiddleware, quotationController.sendQuotation);


// router.post('/send-quotation', authMiddleware, quotationController.sendQuotation); // ✅ correct function reference

// module.exports = router;
const express = require("express");
const router = express.Router();
const { sendQuotation } = require('../controllers/quotationController');
const authMiddleware = require('../middleware/authenticate');

router.post("/send-quotation", authMiddleware, sendQuotation);

module.exports = router;
