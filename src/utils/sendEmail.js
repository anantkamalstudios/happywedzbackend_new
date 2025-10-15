
// const transporter = require("../mailer");

// (async () => {
//     try {
//         await transporter.sendMail({
//             from: process.env.SMTP_USER,
//             to: "recipient@example.com",
//             subject: "Test Email",
//             text: "Hello! This is a test email from Node.js backend.",
//         });
//         console.log("✅ Email sent successfully!");
//     } catch (err) {
//         console.error("❌ Error sending email:", err);
//     }
// })();

// const nodemailer = require("../mailer");

// // Transporter setup (use your own SMTP creds or Gmail with app password)
// const transporter = nodemailer.createTransport({
//     service: "gmail", // or "smtp.yourdomain.com"
//     auth: {
//         user: process.env.EMAIL_USER,   // from .env
//         pass: process.env.EMAIL_PASS    // from .env
//     }
// });

// /**
//  * Send an email
//  * @param {string} to - Receiver email
//  * @param {string} subject - Subject of the email
//  * @param {string} text - Plain text body
//  * @param {string} [html] - Optional HTML body
//  */
// async function sendEmail(to, subject, text, html = null) {
//     try {
//         const mailOptions = {
//             from: `"HappyWedz" <${process.env.EMAIL_USER}>`,
//             to,
//             subject,
//             text,
//             html: html || text
//         };

//         await transporter.sendMail(mailOptions);
//         console.log(`✅ Email sent successfully to ${to}`);
//         return true;
//     } catch (err) {
//         console.error("❌ Email sending failed:", err.message);
//         return false;
//     }
// }

// module.exports = sendEmail;
// 'use strict';

// const nodemailer = require('nodemailer');

// // Setup transporter (Gmail example)
// const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//         user: process.env.EMAIL_USER, // your Gmail email
//         pass: process.env.EMAIL_PASS  // Gmail App Password
//     }
// });

// // Self-invoking function to test email
// (async () => {
//     try {
//         await transporter.sendMail({
//             from: `"HappyWedz" <${process.env.EMAIL_USER}>`,
//             to: 'recipient@example.com',
//             subject: 'Test Email',
//             text: 'Hello! This is a test email from Node.js backend.'
//         });
//         console.log('✅ Email sent successfully!');
//     } catch (err) {
//         console.error('❌ Error sending email:', err.message);
//     }
// })();
'use strict';

const nodemailer = require('nodemailer');
require('dotenv').config();

// Create transporter
const transporter = nodemailer.createTransport({
    service: 'gmail', // you can use other SMTP providers
    auth: {
        user: process.env.EMAIL_USER, // your Gmail/email
        pass: process.env.EMAIL_PASS  // app password or email password
    }
});

// Test transporter connection (optional)
transporter.verify((error, success) => {
    if (error) {
        console.error('❌ Email transporter error:', error);
    } else {
        console.log('✅ Email transporter is ready');
    }
});

/**
 * Send an email
 * @param {string} to - Receiver email
 * @param {string} subject - Subject line
 * @param {string} text - Plain text body
 * @param {string} html - Optional HTML body
 */
async function sendEmail(to, subject, text, html = null) {
    try {
        const mailOptions = {
            from: `"HappyWedz" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            text,
            html: html || text
        };

        await transporter.sendMail(mailOptions);
        console.log(`✅ Email sent successfully to ${to}`);
        return true;
    } catch (err) {
        console.error(`❌ Failed to send email to ${to}:`, err.message);
        return false;
    }
}

module.exports = sendEmail; // Export function directly
