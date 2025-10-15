// const { Notification } = require('../models');

// exports.list = async (req, res) => {
//     try {
//         const notifications = await Notification.findAll({ where: { userId: req.user.id }, order: [['createdAt', 'DESC']], limit: 200 });
//         res.json({ notifications });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: 'Server error' });
//     }
// };

// exports.markRead = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const n = await Notification.findOne({ where: { id, userId: req.user.id } });
//         if (!n) return res.status(404).json({ message: 'Not found' });
//         n.read = true;
//         await n.save();
//         res.json({ ok: true });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: 'Server error' });
//     }
// };
// const Notification = require('../models/notification');

// // Get all notifications for a user
// exports.getNotifications = async (req, res) => {
//     try {
//         const notifications = await Notification.findAll({
//             where: { user_id: req.params.userId },
//             order: [['created_at', 'DESC']]
//         });
//         res.json({ success: true, data: notifications });
//     } catch (err) {
//         res.status(500).json({ success: false, error: err.message });
//     }
// };

// // Mark notification as read
// exports.markAsRead = async (req, res) => {
//     try {
//         await Notification.update({ read_status: true }, { where: { id: req.params.id } });
//         res.json({ success: true, message: 'Notification marked as read' });
//     } catch (err) {
//         res.status(500).json({ success: false, error: err.message });
//     }
// };
const { Notification } = require("../models");

// ✅ Create Notification
exports.createNotification = async (req, res) => {
    try {
        const notification = await Notification.create({
            user_id: req.body.user_id,
            title: req.body.title || null,
            message: req.body.message,
            read_status: false,
            type: req.body.type || "info",
            payload: req.body.payload || {},
            module: req.body.module || "general",
            reference_id: req.body.reference_id || null
        });

        res.status(201).json({ success: true, notification });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
};

// ✅ Get All Notifications
exports.getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.findAll({
            order: [["created_at", "DESC"]]
        });
        res.status(200).json({ success: true, notifications });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// ✅ Mark Notification as Read
exports.markAsRead = async (req, res) => {
    try {
        const { id } = req.params;
        const notification = await Notification.findByPk(id);

        if (!notification) {
            return res.status(404).json({ success: false, message: "Notification not found" });
        }

        notification.read_status = true;
        await notification.save();

        res.status(200).json({ success: true, notification });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// ✅ Delete Notification
exports.deleteNotification = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Notification.destroy({ where: { id } });

        if (!deleted) {
            return res.status(404).json({ success: false, message: "Notification not found" });
        }

        res.status(200).json({ success: true, message: "Notification deleted" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
