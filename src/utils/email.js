const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: 587,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});

const sendEmail = async (to, subject, html) => {
    await transporter.sendMail({
        from: `"HappyWedz" <${process.env.SMTP_USER}>`,
        to,
        subject,
        html
    });
};

module.exports = { sendEmail };
// src/utils/email.js
// const nodemailer = require("nodemailer");

// const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//         user: process.env.SMTP_USER,
//         pass: process.env.SMTP_PASS,
//     },
// });

// async function sendEmail(to, subject, text, html) {
//     return transporter.sendMail({
//         from: process.env.SMTP_USER,
//         to,
//         subject,
//         text,
//         html,
//     });
// }

// module.exports = { sendEmail };   // ✅ export properly
