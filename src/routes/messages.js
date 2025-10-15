// const express = require('express');
// const router = express.Router();
// const ensureAuth = require('../middleware/authenticate');
// const message = require('../controllers/messageController');
// const roleCheck = require('../middleware/roleCheck');

// router.post('/send', ensureAuth, message.sendMessage);
// router.get('/', ensureAuth, message.listForUser);

// // admin can access all messages via /api/admin/messages
// module.exports = router;
// const express = require("express");
// const router = express.Router();
// const authMiddleware = require("../middleware/authenticate");
// const messageController = require("../controllers/messageController");

// // send message
// router.post("/send", authMiddleware, messageController.sendMessage);

// // list messages for user
// router.get("/user", authMiddleware, messageController.listMessagesForUser);

// // list messages for vendor
// router.get("/vendor", authMiddleware, messageController.listMessagesForVendor);

// module.exports = router;
// const express = require('express');
// const router = express.Router();
// const db = require('../models');
// const mailer = require('../utils/mailer');

// // Post a message or quotation (sender can be user or vendor)
// router.post('/:requestId/messages', async (req, res) => {
//     try {
//         const { requestId } = req.params;
//         const { senderId, message, price, type, quotation } = req.body;
//         const request = await db.RequestPricing.findByPk(requestId);
//         if (!request) return res.status(404).json({ error: 'Request not found' });

//         const reply = await db.RequestReply.create({
//             request_id: requestId,
//             sender_id: senderId,
//             message: message || null,
//             type: type || 'message',
//             quotation: quotation || null
//         });

//         // if vendor replied mark request replied
//         if (String(senderId) === String(request.vendor_id)) {
//             request.status = 'replied';
//             request.vendor_replied_at = new Date();
//             await request.save();
//         }

//         // determine recipient
//         const recipientId = (String(senderId) === String(request.user_id)) ? request.vendor_id : request.user_id;
//         await db.Notification.create({
//             user_id: recipientId,
//             title: type === 'quotation' ? 'New Quotation' : 'New Message',
//             message: `New ${type || 'message'} on request #${request.id}`,
//             data: { requestId: request.id }
//         });

//         // send email notification to recipient
//         const sender = await db.User.findByPk(senderId);
//         const recipient = await db.User.findByPk(recipientId);
//         await mailer.sendMessageNotification(request, sender, recipient, reply);

//         res.json({ reply });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Server error' });
//     }
// });

// Get all messages for request
// router.get('/:requestId/messages', async (req, res) => {
//     const messages = await db.RequestReply.findAll({
//         where: { request_id: req.params.requestId },
//         include: [{ model: db.User, as: 'sender', attributes: ['id', 'name', 'role', 'email'] }],
//         order: [['created_at', 'ASC']]
//     });
//     res.json({ messages });
// });

// module.exports = router;
// const router = require('express').Router();
// const authMiddleware = require('../middleware/authenticate');
// const ctrl = require('../controllers/planController');

// router.post('/:requestId', authMiddleware(['vendor']), ctrl.createPlan);
// router.get('/:requestId/list', authMiddleware(['user', 'vendor', 'admin']), ctrl.listPlans);
// router.post('/:planId/select', authMiddleware(['user']), ctrl.selectPlan);

// module.exports = router;
const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');


// Messages
router.post('/message', messageController.sendMessage);
router.get('/chat/:user1/:user2', messageController.getChat);



module.exports = router;
