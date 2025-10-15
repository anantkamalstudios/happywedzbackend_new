const db = require('../models');
const mailer = require('../utils/mailer');

exports.createPlan = async (req, res) => {
    try {
        const { requestId } = req.params;
        const { title, details, price, currency, validTill } = req.body;
        const vendorId = req.user.id;

        const request = await db.RequestPricing.findByPk(requestId);
        if (!request) return res.status(404).json({ error: 'Request not found' });
        if (String(request.vendor_id) !== String(vendorId)) return res.status(403).json({ error: 'Not your request' });

        const plan = await db.Plan.create({
            request_id: requestId, vendor_id: vendorId, title, details: details || {}, price, currency: currency || 'INR', valid_till: validTill || null
        });

        await db.RequestReply.create({
            request_id: requestId, sender_id: vendorId, type: 'quotation', message: `Plan posted: ${title}`, quotation: { title, details, price, currency, validTill }
        });

        await request.update({ status: 'replied', vendor_replied_at: new Date() });

        // notify user and admin
        await db.Notification.create({ user_id: request.user_id, title: 'New Plan', message: `New plan posted for #${request.id}`, data: { planId: plan.id } });
        const admins = await db.User.findAll({ where: { role: 'admin' } });
        for (const a of admins) {
            await db.Notification.create({ user_id: a.id, title: 'Plan Posted', message: `Plan ${plan.title} posted for request #${request.id}`, data: { planId: plan.id } });
        }

        const user = await db.User.findByPk(request.user_id);
        const vendor = await db.User.findByPk(vendorId);
        await mailer.sendPlanNotification(request, plan, user, vendor);

        res.json({ plan });
    } catch (err) {
        console.error(err); res.status(500).json({ error: 'Server error' });
    }
};

exports.listPlans = async (req, res) => {
    const plans = await db.Plan.findAll({ where: { request_id: req.params.requestId }, include: [{ model: db.User, as: 'vendor', attributes: ['id', 'name', 'email'] }], order: [['created_at', 'DESC']] });
    res.json({ plans });
};

exports.selectPlan = async (req, res) => {
    try {
        const { planId } = req.params;
        const { paymentMode } = req.body;
        const userId = req.user.id;
        const plan = await db.Plan.findByPk(planId);
        if (!plan) return res.status(404).json({ error: 'Plan not found' });
        const request = await db.RequestPricing.findByPk(plan.request_id);
        if (String(request.user_id) !== String(userId)) return res.status(403).json({ error: 'Not your request' });

        const booking = await db.Booking.create({
            request_id: request.id,
            plan_id: plan.id,
            user_id: userId,
            vendor_id: plan.vendor_id,
            payment_mode: paymentMode || 'offline',
            amount: plan.price,
            status: 'pending'
        });

        await request.update({ status: 'plan_selected' });

        // notify vendor & admin
        await db.Notification.create({ user_id: plan.vendor_id, title: 'Plan Selected', message: `User selected plan for request #${request.id}`, data: { bookingId: booking.id } });
        const admins = await db.User.findAll({ where: { role: 'admin' } });
        for (const a of admins) {
            await db.Notification.create({ user_id: a.id, title: 'Booking Created', message: `Booking ${booking.id} created`, data: { bookingId: booking.id } });
        }

        const user = await db.User.findByPk(userId);
        const vendor = await db.User.findByPk(plan.vendor_id);
        await mailer.sendBookingCreated(booking, user, vendor, plan);

        res.json({ booking });
    } catch (err) {
        console.error(err); res.status(500).json({ error: 'Server error' });
    }
};
