// const cron = require('node-cron');
// const db = require('../models');
// const mailer = require('../utils/mailer');

// module.exports = () => {
//     // run daily at 10:00 (server). Adjust as needed.
//     cron.schedule('0 10 * * *', async () => {
//         try {
//             console.log('Reminder cron running...');
//             const pending = await db.RequestPricing.findAll({ where: { status: 'replied', user_responded: false } });
//             for (const req of pending) {
//                 const user = await db.User.findByPk(req.user_id);
//                 const vendor = await db.User.findByPk(req.vendor_id);
//                 await mailer.sendReminderToUser(req, user, vendor);
//                 await db.Notification.create({ user_id: user.id, title: 'Reminder', message: `Please respond to ${vendor.name}'s reply`, data: { requestId: req.id } });
//                 await req.update({ reminder_count: req.reminder_count + 1 });
//             }
//         } catch (err) {
//             console.error('Cron error', err);
//         }
//     });
// };
const cron = require('node-cron');
const db = require('../models');
const mailer = require('../utils/mailer');

module.exports = () => {
    cron.schedule('0 10 * * *', async () => { // daily 10:00
        try {
            console.log('Reminder cron running...');
            const pending = await db.RequestPricing.findAll({ where: { status: 'replied', user_responded: false } });
            for (const req of pending) {
                const user = await db.User.findByPk(req.user_id);
                const vendor = await db.User.findByPk(req.vendor_id);
                await mailer.sendReminderToUser(req, user, vendor);
                await db.Notification.create({ user_id: user.id, title: 'Reminder', message: `Please respond to ${vendor.name}'s reply`, data: { requestId: req.id } });
                await req.update({ reminder_count: req.reminder_count + 1 });
            }
        } catch (err) {
            console.error('Cron error', err);
        }
    });
};
