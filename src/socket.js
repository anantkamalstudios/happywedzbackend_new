const jwt = require('jsonwebtoken');
const db = require('./models');
const mailer = require('./utils/mailer');

function authSocket(socket, next) {
    try {
        const token = socket.handshake.auth?.token || socket.handshake.query?.token;
        if (!token) return next(new Error('Authentication error'));
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        socket.user = decoded; // { id, name, role }
        next();
    } catch (err) {
        next(new Error('Authentication error'));
    }
}

function initSocket(io) {
    io.use(authSocket);
    io.on('connection', (socket) => {
        const userId = socket.user.id;
        console.log(`Socket connected: user ${userId}`);

        socket.on('join_request', ({ requestId }) => {
            socket.join(`request_${requestId}`);
        });

        socket.on('leave_request', ({ requestId }) => {
            socket.leave(`request_${requestId}`);
        });

        socket.on('send_message', async (payload) => {
            // payload: { requestId, message, type, quotation }
            try {
                const { requestId, message, type, quotation } = payload;
                const senderId = socket.user.id;
                const reply = await db.RequestReply.create({
                    request_id: requestId,
                    sender_id: senderId,
                    type: type || 'message',
                    message: message || null,
                    quotation: quotation || null
                });

                // update request status if vendor replied with quotation
                const request = await db.RequestPricing.findByPk(requestId);
                if (String(senderId) === String(request.vendor_id)) {
                    await request.update({ status: 'replied', vendor_replied_at: new Date() });
                }

                // emit message to room
                const fullReply = await db.RequestReply.findByPk(reply.id, { include: [{ model: db.User, as: 'sender', attributes: ['id', 'name', 'role', 'email'] }] });
                io.to(`request_${requestId}`).emit('new_message', fullReply);

                // create notification for recipient
                const recipientId = (String(senderId) === String(request.user_id)) ? request.vendor_id : request.user_id;
                await db.Notification.create({
                    user_id: recipientId,
                    title: type === 'quotation' ? 'New Quotation' : 'New Message',
                    message: `New ${type || 'message'} on request #${requestId}`,
                    data: { requestId }
                });

                // send email notification
                const sender = await db.User.findByPk(senderId);
                const recipient = await db.User.findByPk(recipientId);
                await mailer.sendMessageNotification(request, sender, recipient, fullReply);

            } catch (err) {
                console.error('send_message error', err);
            }
        });

        socket.on('disconnect', () => {
            console.log(`Socket disconnected: user ${userId}`);
        });
    });
}

module.exports = { initSocket };
