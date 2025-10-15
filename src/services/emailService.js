const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

exports.sendWelcomeEmail = async (email, name, role) => {
    await transporter.sendMail({
        from: `"Wedding App" <${process.env.SMTP_USER}>`,
        to: email,
        subject: "Welcome to Wedding App",
        html: `<h3>Hi ${name},</h3><p>Your ${role} account has been successfully registered.</p>`,
    });
};

exports.sendOtpEmail = async (email, otp) => {
    await transporter.sendMail({
        from: `"Wedding App" <${process.env.SMTP_USER}>`,
        to: email,
        subject: "Your OTP Code",
        text: `Your OTP code is ${otp}. It expires in 10 minutes.`,
    });
};

exports.generateOtp = () => Math.floor(100000 + Math.random() * 900000);
