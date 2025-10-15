// const { User, Vendor, RequestPricing, Message, Notification, Payment } = require("../models");
// const Razorpay = require("razorpay");
// const mailService = require("../services/mailService");

// const razorpay = new Razorpay({
//     key_id: process.env.RAZORPAY_KEY,
//     key_secret: process.env.RAZORPAY_SECRET
// });

// ---- REQUEST PRICING ----
// exports.createRequest = async (req, res) => {
//     try {
//         const lead = await RequestPricing.create(req.body);

//         // Notifications
//         await Notification.bulkCreate([
//             { userId: req.body.userId, title: "Request Submitted", message: "Your enquiry has been sent." },
//             { userId: req.body.vendorId, title: "New Request", message: "You have a new enquiry." }
//         ]);

//         // Mail
//         mailService.sendLeadMail(req.body);

//         res.json(lead);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.getRequests = async (req, res) => {
//     const requests = await RequestPricing.findAll();
//     res.json(requests);
// };

// // ---- MESSAGES ----
// exports.sendMessage = async (req, res) => {
//     const msg = await Message.create(req.body);
//     await Notification.create({
//         userId: req.body.receiverId,
//         title: "New Message",
//         message: req.body.message
//     });
//     res.json(msg);
// };

// exports.getMessages = async (req, res) => {
//     const msgs = await Message.findAll({ where: { requestId: req.params.requestId } });
//     res.json(msgs);
// };

// // ---- NOTIFICATIONS ----
// exports.getNotifications = async (req, res) => {
//     const notifs = await Notification.findAll({ where: { userId: req.params.userId } });
//     res.json(notifs);
// };

// // ---- PAYMENTS ----
// exports.createOrder = async (req, res) => {
//     const { amount, requestId, userId, vendorId } = req.body;
//     try {
//         const order = await razorpay.orders.create({ amount: amount * 100, currency: "INR" });
//         const payment = await Payment.create({
//             requestId, userId, vendorId, amount,
//             razorpayOrderId: order.id
//         });
//         res.json({ order, payment });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.verifyPayment = async (req, res) => {
//     const { paymentId, orderId, status } = req.body;
//     const payment = await Payment.findOne({ where: { razorpayOrderId: orderId } });
//     if (payment) {
//         payment.razorpayPaymentId = paymentId;
//         payment.status = status;
//         await payment.save();
//     }
//     res.json(payment);
// };
// exports.createRequest = async (req, res) => {
//     try {
//         const lead = await RequestPricing.create(req.body);

//         await Notification.bulkCreate([
//             { userId: req.body.userId, title: "Request Submitted", message: "Your enquiry has been sent." },
//             { userId: req.body.vendorId, title: "New Request", message: "You have a new enquiry." }
//         ]);

//         if (mailService.sendLeadMail) await mailService.sendLeadMail(req.body);

//         res.json(lead);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.getRequests = async (req, res) => {
//     try {
//         const requests = await RequestPricing.findAll({ order: [['createdAt', 'DESC']] });
//         res.json(requests);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.sendMessage = async (req, res) => {
//     try {
//         if (!req.body.receiverId) return res.status(400).json({ error: "receiverId is required" });

//         const msg = await Message.create(req.body);

//         await Notification.create({
//             userId: req.body.receiverId,
//             title: "New Message",
//             message: req.body.message
//         });

//         res.json(msg);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.getMessages = async (req, res) => {
//     try {
//         const { requestId } = req.params;
//         if (!requestId) return res.status(400).json({ error: "requestId is required" });

//         const msgs = await Message.findAll({ where: { requestId } });
//         res.json(msgs);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.getNotifications = async (req, res) => {
//     try {
//         const { userId } = req.params;
//         if (!userId) return res.status(400).json({ error: "userId is required" });

//         const notifs = await Notification.findAll({ where: { userId }, order: [['createdAt', 'DESC']] });
//         res.json(notifs);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.createOrder = async (req, res) => {
//     try {
//         const { amount, requestId, userId, vendorId } = req.body;
//         if (!amount || amount <= 0) return res.status(400).json({ error: "Invalid amount" });

//         const order = await razorpay.orders.create({ amount: amount * 100, currency: "INR" });
//         const payment = await Payment.create({ requestId, userId, vendorId, amount, razorpayOrderId: order.id });

//         res.json({ order, payment });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.verifyPayment = async (req, res) => {
//     try {
//         const { paymentId, orderId, status } = req.body;
//         const payment = await Payment.findOne({ where: { razorpayOrderId: orderId } });

//         if (!payment) return res.status(404).json({ error: "Payment not found" });

//         payment.razorpayPaymentId = paymentId;
//         payment.status = status;
//         await payment.save();

//         res.json(payment);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// const { User, Vendor, RequestPricing, Message, Notification, Payment } = require("../models");
// const Razorpay = require("razorpay");
// const mailService = require("../services/mailService");
// const razorpay = require('../utils/razorpay');

// const razorpay = new Razorpay({
//     key_id: process.env.RAZORPAY_KEY,
//     key_secret: process.env.RAZORPAY_SECRET
// });

// // ---- REQUEST PRICING ----
// exports.createRequest = async (req, res) => {
//     try {
//         const lead = await RequestPricing.create(req.body);

//         // Notifications
//         await Notification.bulkCreate([
//             {
//                 userId: req.body.userId,
//                 type: "request",
//                 payload: { requestId: lead.id },
//                 title: "Request Submitted",
//                 message: "Your enquiry has been sent."
//             },
//             {
//                 userId: req.body.vendorId,
//                 type: "request",
//                 payload: { requestId: lead.id },
//                 title: "New Request",
//                 message: "You have a new enquiry."
//             }
//         ]);

//         // Mail
//         if (mailService.sendLeadMail) await mailService.sendLeadMail(req.body);

//         res.json(lead);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.getRequests = async (req, res) => {
//     try {
//         const requests = await RequestPricing.findAll({ order: [['createdAt', 'DESC']] });
//         res.json(requests);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// // ---- MESSAGES ----
// exports.sendMessage = async (req, res) => {
//     try {
//         if (!req.body.receiverId) return res.status(400).json({ error: "receiverId is required" });

//         const msg = await Message.create(req.body);

//         await Notification.create({
//             userId: req.body.receiverId,
//             type: "message",
//             payload: { requestId: req.body.requestId, messageId: msg.id },
//             title: "New Message",
//             message: req.body.message
//         });

//         res.json(msg);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.getMessages = async (req, res) => {
//     try {
//         const { requestId } = req.params;
//         if (!requestId) return res.status(400).json({ error: "requestId is required" });

//         const msgs = await Message.findAll({ where: { requestId }, order: [['createdAt', 'ASC']] });
//         res.json(msgs);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// // ---- NOTIFICATIONS ----
// exports.getNotifications = async (req, res) => {
//     try {
//         const { userId } = req.params;
//         if (!userId) return res.status(400).json({ error: "userId is required" });

//         const notifs = await Notification.findAll({
//             where: { userId },
//             order: [['createdAt', 'DESC']]
//         });
//         res.json(notifs);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// // ---- PAYMENTS ----
// exports.createOrder = async (req, res) => {
//     try {
//         const { amount, requestId, userId, vendorId } = req.body;
//         if (!amount || amount <= 0) return res.status(400).json({ error: "Invalid amount" });

//         const order = await razorpay.orders.create({ amount: amount * 100, currency: "INR" });

//         const payment = await Payment.create({
//             requestId, userId, vendorId, amount,
//             razorpayOrderId: order.id
//         });

//         // Notification to user
//         await Notification.create({
//             userId,
//             type: "payment",
//             payload: { requestId, paymentId: payment.id },
//             title: "Payment Initiated",
//             message: `Payment of ₹${amount} initiated.`
//         });

//         res.json({ order, payment });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };

// exports.verifyPayment = async (req, res) => {
//     try {
//         const { paymentId, orderId, status } = req.body;
//         const payment = await Payment.findOne({ where: { razorpayOrderId: orderId } });

//         if (!payment) return res.status(404).json({ error: "Payment not found" });

//         payment.razorpayPaymentId = paymentId;
//         payment.status = status;
//         await payment.save();

//         // Notify user
//         await Notification.create({
//             userId: payment.userId,
//             type: "payment",
//             payload: { requestId: payment.requestId, paymentId: payment.id },
//             title: `Payment ${status}`,
//             message: `Your payment of ₹${payment.amount} is ${status}.`
//         });

//         res.json(payment);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// };



const { User, Vendor, RequestPricing, Message, Notification, Payment } = require("../models");
const mailService = require("../services/mailService");
const razorpay = require("../utils/razorpay"); // ✅ only use initialized instance
// ---- REQUEST PRICING ----
exports.createRequest = async (req, res) => {
    try {
        const lead = await RequestPricing.create(req.body);

        // Notifications
        await Notification.bulkCreate([
            {
                userId: req.body.userId,
                type: "request",
                payload: { requestId: lead.id },
                title: "Request Submitted",
                message: "Your enquiry has been sent."
            },
            {
                userId: req.body.vendorId,
                type: "request",
                payload: { requestId: lead.id },
                title: "New Request",
                message: "You have a new enquiry."
            }
        ]);

        // Mail
        if (mailService.sendLeadMail) {
            await mailService.sendLeadMail(req.body);
        }

        res.json(lead);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

exports.getRequests = async (req, res) => {
    try {
        const requests = await RequestPricing.findAll({ order: [["createdAt", "DESC"]] });
        res.json(requests);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

// ---- MESSAGES ----
exports.sendMessage = async (req, res) => {
    try {
        if (!req.body.receiverId) {
            return res.status(400).json({ error: "receiverId is required" });
        }

        const msg = await Message.create(req.body);

        await Notification.create({
            userId: req.body.receiverId,
            type: "message",
            payload: { requestId: req.body.requestId, messageId: msg.id },
            title: "New Message",
            message: req.body.message
        });

        res.json(msg);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

exports.getMessages = async (req, res) => {
    try {
        const { requestId } = req.params;
        if (!requestId) {
            return res.status(400).json({ error: "requestId is required" });
        }

        const msgs = await Message.findAll({
            where: { requestId },
            order: [["createdAt", "ASC"]]
        });
        res.json(msgs);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

// ---- NOTIFICATIONS ----
exports.getNotifications = async (req, res) => {
    try {
        const { userId } = req.params;
        if (!userId) {
            return res.status(400).json({ error: "userId is required" });
        }

        const notifs = await Notification.findAll({
            where: { userId },
            order: [["createdAt", "DESC"]]
        });
        res.json(notifs);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

// ---- PAYMENTS ----
exports.createOrder = async (req, res) => {
    try {
        const { amount, requestId, userId, vendorId } = req.body;
        if (!amount || amount <= 0) {
            return res.status(400).json({ error: "Invalid amount" });
        }

        if (!razorpay) {
            return res.status(500).json({ error: "Razorpay not initialized" });
        }

        const order = await razorpay.orders.create({
            amount: amount * 100,
            currency: "INR",
            receipt: `receipt_${requestId}`
        });

        const payment = await Payment.create({
            requestId,
            userId,
            vendorId,
            amount,
            razorpayOrderId: order.id
        });

        // Notification to user
        await Notification.create({
            userId,
            type: "payment",
            payload: { requestId, paymentId: payment.id },
            title: "Payment Initiated",
            message: `Payment of ₹${amount} initiated.`
        });

        res.json({ order, payment });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

exports.verifyPayment = async (req, res) => {
    try {
        const { paymentId, orderId, status } = req.body;
        const payment = await Payment.findOne({ where: { razorpayOrderId: orderId } });

        if (!payment) {
            return res.status(404).json({ error: "Payment not found" });
        }

        payment.razorpayPaymentId = paymentId;
        payment.status = status;
        await payment.save();

        // Notify user
        await Notification.create({
            userId: payment.userId,
            type: "payment",
            payload: { requestId: payment.requestId, paymentId: payment.id },
            title: `Payment ${status}`,
            message: `Your payment of ₹${payment.amount} is ${status}.`
        });

        res.json(payment);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};
