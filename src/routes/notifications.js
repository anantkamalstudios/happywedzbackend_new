// const express = require('express');
// const router = express.Router();
// const ensureAuth = require('../middleware/authenticate');
// const notification = require('../controllers/notificationController');

// router.get('/', ensureAuth, notification.list);
// router.post('/:id/read', ensureAuth, notification.markRead);

// module.exports = router;
// const router = require('express').Router();
// const db = require('../models');
// const authMiddleware = require('../middleware/authenticate');

// router.get('/:userId', authMiddleware(['User', 'Vendor', 'Admin']), async (req, res) => {
//     const notes = await db.Notification.findAll({ where: { user_id: req.params.userId }, order: [['created_at', 'DESC']] });
//     res.json({ notifications: notes });
// });

// module.exports = router;
// const express = require('express');
// const router = express.Router();
// const notificationController = require('../controllers/notificationController');

// // -------- NOTIFICATIONS --------

// // Get all notifications for a user
// router.get('/:userId', notificationController.getNotifications);

// // Mark a notification as read
// router.put('/:id/read', notificationController.markAsRead);

// module.exports = router;
const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');

router.post("/notifications", notificationController.createNotification);
router.get("/notifications", notificationController.getNotifications);
router.put("/notifications/:id/read", notificationController.markAsRead);
router.delete("/notifications/:id", notificationController.deleteNotification);
module.exports = router;