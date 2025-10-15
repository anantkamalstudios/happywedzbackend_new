const { Message, Quotation, User, Vendor } = require('../models');
const transporter = require('../config/email');

exports.vendorReplyQuotation = async (req, res) => {
    try {
        const { quotationId, body, items, total } = req.body;
        const vendorId = req.user.id; // Vendor is logged in

        const quotation = await Quotation.findByPk(quotationId);
        if (!quotation) return res.status(404).json({ msg: 'Quotation not found' });

        // Update quotation with vendor reply
        quotation.items = items || quotation.items;
        quotation.total = total || quotation.total;
        quotation.status = 'replied';
        await quotation.save();

        // Create a message to user
        const message = await Message.create({
            fromUserId: null,
            toUserId: quotation.userId,
            toVendorId: vendorId,
            quotationId: quotation.id,
            body
        });

        // Send email to user
        const user = await User.findByPk(quotation.userId);
        if (user?.email) {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: user.email,
                subject: `New Quotation Reply from Vendor`,
                html: `<p>Vendor has replied to your request. Please check the dashboard.</p>`
            });
        }

        res.json({ msg: 'Quotation replied and message sent to user', message, quotation });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
};
