const nodemailer = require('nodemailer');
require('dotenv').config();

const FROM = process.env.FROM_EMAIL || 'gayatridbachhav@gmail.com';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:4000';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});

function baseHtml(title, inner) {
    return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:680px;margin:18px auto;border:1px solid #eee;border-radius:8px;overflow:hidden;">
    <div style="background:#fff;padding:18px;">
      <h2 style="margin:0;color:#333">${title}</h2>
      <p style="margin:6px 0 0;color:#777;font-size:13px">WeddingWire-style notification</p>
    </div>
    <div style="background:#fafafa;padding:16px;">${inner}</div>
    <div style="padding:12px;background:#fff;border-top:1px solid #eee;font-size:12px;color:#666;">This is an automated message from your platform.</div>
  </div>`;
}

module.exports = {
    sendMail: async (to, subject, html) => {
        await transporter.sendMail({ from: FROM, to, subject, html });
    },

    sendNewRequestToVendor: async (request, user, vendor) => {
        const inner = `
      <p><strong>${user.name}</strong> submitted a request for <strong>${request.event_date || 'date'}</strong>.</p>
      <p><strong>Message:</strong></p><p>${request.message || ''}</p>
      <p style="margin-top:14px;">
        <a href="${FRONTEND_URL}/vendor/leads/${request.id}" style="padding:10px 14px;background:#e91e63;color:white;border-radius:6px;text-decoration:none;">View Request</a>
      </p>
    `;
        await module.exports.sendMail(vendor.email, `New Request from ${user.name}`, baseHtml('New Request Received', inner));
    },

    sendRequestConfirmationToUser: async (request, user, vendor) => {
        const inner = `
      <p>Hi ${user.name}, your request has been sent to <strong>${vendor.name}</strong>.</p>
      <p><strong>Message:</strong></p><p>${request.message || ''}</p>
      <p style="margin-top:12px;"><strong>Vendor will contact you soon.</strong></p>
      <p style="margin-top:12px;"><a href="${FRONTEND_URL}/leads/${request.id}" style="padding:10px 14px;background:#007bff;color:white;border-radius:6px;text-decoration:none;">View Request</a></p>
    `;
        await module.exports.sendMail(user.email, 'Request submitted', baseHtml('Request Received', inner));
    },

    sendMessageNotification: async (request, sender, recipient, reply) => {
        const isQuotation = reply.type === 'quotation';
        let inner = `<p><strong>${sender.name}</strong> sent a ${isQuotation ? 'quotation' : 'message'} on request #${request.id}.</p>`;
        if (reply.message) inner += `<p style="margin-top:6px;">${reply.message}</p>`;
        if (isQuotation && reply.quotation) inner += `<pre style="white-space:pre-wrap;margin-top:8px;">${JSON.stringify(reply.quotation, null, 2)}</pre>`;
        inner += `<p style="margin-top:12px;"><a href="${FRONTEND_URL}/leads/${request.id}" style="padding:10px 14px;background:#007bff;color:white;border-radius:6px;text-decoration:none;">Open Conversation</a></p>`;
        await module.exports.sendMail(recipient.email, `${sender.name} sent a message`, baseHtml('Message Received', inner));
    },

    sendPlanNotification: async (request, plan, user, vendor) => {
        const inner = `
      <p><strong>${vendor.name}</strong> shared a plan: <strong>${plan.title}</strong></p>
      <p><strong>Price:</strong> ${plan.currency} ${plan.price}</p>
      <pre style="white-space:pre-wrap;margin-top:8px;">${JSON.stringify(plan.details || {}, null, 2)}</pre>
      <p style="margin-top:12px;">
        <a href="${FRONTEND_URL}/leads/${request.id}" style="padding:10px 14px;background:#28a745;color:white;border-radius:6px;text-decoration:none;margin-right:8px;">Choose Plan</a>
        <a href="${FRONTEND_URL}/leads/${request.id}" style="padding:10px 14px;background:#6c757d;color:white;border-radius:6px;text-decoration:none;">View Conversation</a>
      </p>
    `;
        await module.exports.sendMail(user.email, 'New Plan from Vendor', baseHtml('Plan / Quotation Received', inner));
    },

    sendBookingCreated: async (booking, user, vendor, plan) => {
        const inner = `
      <p>Booking created for <strong>${plan.title}</strong>.</p>
      <p><strong>Amount:</strong> ${plan.currency} ${booking.amount}</p>
      <p style="margin-top:12px;"><a href="${FRONTEND_URL}/bookings/${booking.id}" style="padding:10px 14px;background:#007bff;color:white;border-radius:6px;text-decoration:none;">View Booking</a></p>
    `;
        await module.exports.sendMail(user.email, 'Booking Created', baseHtml('Booking Created', inner));
        await module.exports.sendMail(vendor.email, 'Booking Created', baseHtml('Booking Received', inner));
    },

    sendPaymentReceipt: async (booking, user, vendor, plan) => {
        const inner = `
      <p>Payment received for booking <strong>#${booking.id}</strong>.</p>
      <p><strong>Amount:</strong> ${plan.currency} ${booking.amount}</p>
      <p>Booking is confirmed.</p>
      <p style="margin-top:12px;"><a href="${FRONTEND_URL}/bookings/${booking.id}" style="padding:10px 14px;background:#28a745;color:white;border-radius:6px;text-decoration:none;">View Booking</a></p>
    `;
        await module.exports.sendMail(user.email, 'Payment Received - Booking Confirmed', baseHtml('Payment Receipt', inner));
        await module.exports.sendMail(vendor.email, 'Booking Confirmed', baseHtml('Booking Confirmed', inner));
    },

    sendReminderToUser: async (request, user, vendor) => {
        const inner = `<p>Reminder: please respond to ${vendor.name}'s message on your request.</p>
      <p style="margin-top:12px;"><a href="${FRONTEND_URL}/leads/${request.id}" style="padding:10px 14px;background:#e91e63;color:white;border-radius:6px;text-decoration:none;">Open Conversation</a></p>`;
        await module.exports.sendMail(user.email, 'Reminder: Please respond', baseHtml('Reminder', inner));
    }
};
