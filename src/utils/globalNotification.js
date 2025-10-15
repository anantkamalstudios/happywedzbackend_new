// const { Notification } = require('../models'); // your Notification model

// // Function to create notification
// const createNotification = async ({ userId, vendorId, admin = false, title, message }) => {
//     try {
//         await Notification.create({
//             userId: userId || null,
//             vendorId: vendorId || null,
//             admin,
//             title,
//             message,
//         });
//     } catch (err) {
//         console.error("Notification creation error:", err);
//     }
// };

// module.exports = { createNotification };
// utils/globalNotification.js
const { Notification } = require('../models');

async function createNotification({ userId = null, vendorId = null, admin = false, title, message }) {
    try {
        let uid = userId;

        if (vendorId) uid = vendorId;
        if (admin) {
            const admins = await require('../models').User.findAll({ where: { role: 'admin' } });
            for (const a of admins) {
                await Notification.create({
                    user_id: a.id,
                    title,
                    message
                });
            }
            return;
        }

        if (!uid) throw new Error("Notification requires userId, vendorId, or admin flag.");

        await Notification.create({
            user_id: uid,
            title,
            message
        });
    } catch (err) {
        console.error("Notification creation error:", err);
    }
}

module.exports = { createNotification };
