
// const db = require('../models');
// const mailer = require('../utils/mailer');

// exports.postMessage = async (req, res) => {
//     try {
//         const { requestId } = req.params;
//         const { message, type, quotation } = req.body;
//         const senderId = req.user.id;

//         const request = await db.RequestPricing.findByPk(requestId);
//         if (!request) return res.status(404).json({ error: 'Not found' });

//         const reply = await db.RequestReply.create({
//             request_id: requestId,
//             sender_id: senderId,
//             type: type || 'message',
//             message: message || null,
//             quotation: quotation || null
//         });

//         if (String(senderId) === String(request.vendor_id)) {
//             await request.update({ status: 'replied', vendor_replied_at: new Date() });
//         }

//         const recipientId = String(senderId) === String(request.user_id) ? request.vendor_id : request.user_id;
//         await db.Notification.create({ user_id: recipientId, title: type === 'quotation' ? 'New Quotation' : 'New Message', message: `New ${type || 'message'} on request #${request.id}`, data: { requestId: request.id } });

//         const sender = await db.User.findByPk(senderId);
//         const recipient = await db.User.findByPk(recipientId);
//         await mailer.sendMessageNotification(request, sender, recipient, reply);

//         res.json({ reply });
//     } catch (err) {
//         console.error(err); res.status(500).json({ error: 'Server error' });
//     }
// };

// exports.getMessages = async (req, res) => {
//     const messages = await db.RequestReply.findAll({
//         where: { request_id: req.params.requestId },
//         include: [{ model: db.User, as: 'sender', attributes: ['id', 'name', 'role', 'email'] }],
//         order: [['created_at', 'ASC']]
//     });
//     res.json({ messages });
// };
const Message = require('../models/message');
const Notification = require('../models/notification');
const { Op } = require('sequelize');

// Send a message (User/Vendor/Admin)
exports.sendMessage = async (req, res) => {
    try {
        const { sender_id, receiver_id, module, reference_id, message } = req.body;

        // Create message
        const newMessage = await Message.create({ sender_id, receiver_id, module, reference_id, message });

        // Create notification for receiver
        await Notification.create({
            user_id: receiver_id,
            module,
            reference_id,
            message: `New message from ID ${sender_id}`
        });

        res.status(201).json({ success: true, data: newMessage });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Get chat between two users
exports.getChat = async (req, res) => {
    try {
        const { user1, user2 } = req.params;

        const messages = await Message.findAll({
            where: {
                [Op.or]: [
                    { sender_id: user1, receiver_id: user2 },
                    { sender_id: user2, receiver_id: user1 }
                ]
            },
            order: [['created_at', 'ASC']]
        });

        res.json({ success: true, data: messages });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
