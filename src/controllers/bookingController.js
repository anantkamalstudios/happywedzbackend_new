const db = require('../models');
const mailer = require('../utils/mailer');

exports.listUserBookings = async (req, res) => {
    const bookings = await db.Booking.findAll({ where: { user_id: req.params.userId }, include: [{ model: db.Plan, as: 'plan' }, { model: db.RequestPricing, as: 'request' }] });
    res.json({ bookings });
};

exports.listVendorBookings = async (req, res) => {
    const bookings = await db.Booking.findAll({ where: { vendor_id: req.params.vendorId }, include: [{ model: db.Plan, as: 'plan' }, { model: db.RequestPricing, as: 'request' }] });
    res.json({ bookings });
};

// simulate payment
exports.payBooking = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const { txnRef, paymentMode } = req.body;
        const userId = req.user.id;
        const booking = await db.Booking.findByPk(bookingId);
        if (!booking) return res.status(404).json({ error: 'Not found' });
        if (String(booking.user_id) !== String(userId)) return res.status(403).json({ error: 'Not allowed' });

        booking.paid = true;
        booking.payment_mode = paymentMode || booking.payment_mode;
        booking.status = 'confirmed';
        booking.booked_at = new Date();
        await booking.save();

        const request = await db.RequestPricing.findByPk(booking.request_id);
        await request.update({ status: 'paid', user_responded: true });

        await db.Notification.create({ user_id: booking.vendor_id, title: 'Payment Received', message: `Booking ${booking.id} paid`, data: { bookingId: booking.id } });
        const admins = await db.User.findAll({ where: { role: 'admin' } });
        for (const a of admins) {
            await db.Notification.create({ user_id: a.id, title: 'Booking Confirmed', message: `Booking ${booking.id} confirmed`, data: { bookingId: booking.id } });
        }

        const user = await db.User.findByPk(booking.user_id);
        const vendor = await db.User.findByPk(booking.vendor_id);
        const plan = await db.Plan.findByPk(booking.plan_id);
        await mailer.sendPaymentReceipt(booking, user, vendor, plan);

        res.json({ booking });
    } catch (err) {
        console.error(err); res.status(500).json({ error: 'Server error' });
    }
};
