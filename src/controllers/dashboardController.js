const { User, Guest, Checklist, BudgetItem, Booking, Quotation, Event, Message, Notification, Vendor } = require('../models');

exports.getOverview = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findByPk(userId, {
            attributes: ['id', 'name', 'email', 'weddingDate', 'weddingLocation', 'budget', 'guestsCount', 'profilePic', 'role']
        });

        const [guestsCount, bookings, checklistItems, budgetItems, quotations, events, unreadNotifications, messages] = await Promise.all([
            Guest.count({ where: { userId } }),
            Booking.findAll({ where: { userId }, include: [{ model: Vendor }] }),
            Checklist.findAll({ where: { userId } }),
            BudgetItem.findAll({ where: { userId } }),
            Quotation.findAll({ where: { userId }, include: [{ model: Vendor }] }),
            Event.findAll({ where: { userId } }),
            Notification.count({ where: { userId, read: false } }),
            Message.findAll({ where: { fromUserId: userId }, limit: 20 })
        ]);

        res.json({
            user,
            counts: {
                guests: guestsCount,
                bookings: bookings.length,
                unreadNotifications
            },
            bookings,
            checklist: checklistItems,
            budgetItems,
            quotations,
            events,
            messages
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.toggleChecklist = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await Checklist.findOne({ where: { id, userId: req.user.id } });
        if (!item) return res.status(404).json({ message: 'Not found' });
        item.done = !item.done;
        await item.save();
        res.json({ item });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addGuest = async (req, res) => {
    try {
        const { name, phone, email, group } = req.body;
        const guest = await Guest.create({ userId: req.user.id, name, phone, email, group });
        res.json({ guest });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
