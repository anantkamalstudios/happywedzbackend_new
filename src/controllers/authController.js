// const { User } = require('../models');
// const generateToken = require('../utils/generateToken');
// const nodemailer = require('nodemailer');

// // Register
// exports.registerUser = async (req, res) => {
//     try {
//         const { name, email, password, role, phone, weddingVenue, country, city, weddingDate } = req.body;

//         let user = await User.findOne({ where: { email } });
//         if (user) return res.status(400).json({ message: 'User already exists' });

//         user = await User.create({ name, email, password, role, phone, weddingVenue, country, city, weddingDate });
//         const token = generateToken(user);

//         res.json({ success: true, token, user });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Login email/password
// exports.loginUser = async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const user = await User.findOne({ where: { email } });
//         if (!user) return res.status(400).json({ message: 'User not found' });

//         const isMatch = await user.matchPassword(password);
//         if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

//         const token = generateToken(user);
//         res.json({ success: true, token, user });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Send OTP
// exports.sendOtp = async (req, res) => {
//     try {
//         const { email } = req.body;
//         let user = await User.findOne({ where: { email } });
//         if (!user) return res.status(400).json({ message: 'User not found' });

//         const otp = Math.floor(100000 + Math.random() * 900000).toString();
//         user.otp = otp;
//         user.otpExpire = new Date(Date.now() + 5 * 60 * 1000);
//         await user.save();

//         // send via email
//         const transporter = nodemailer.createTransport({
//             service: 'gmail',
//             auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
//         });
//         await transporter.sendMail({
//             from: process.env.EMAIL_USER,
//             to: email,
//             subject: 'Your OTP Code',
//             text: `Your OTP is ${otp}`
//         });

//         res.json({ success: true, message: 'OTP sent' });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Verify OTP
// exports.verifyOtp = async (req, res) => {
//     try {
//         const { email, otp } = req.body;
//         let user = await User.findOne({ where: { email } });
//         if (!user) return res.status(400).json({ message: 'User not found' });

//         if (user.otp !== otp || user.otpExpire < new Date()) {
//             return res.status(400).json({ message: 'Invalid or expired OTP' });
//         }

//         user.otp = null;
//         user.otpExpire = null;
//         await user.save();

//         const token = generateToken(user);
//         res.json({ success: true, token, user });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Google OAuth callback
// exports.googleCallback = async (req, res) => {
//     const token = generateToken(req.user);
//     res.json({ success: true, token, user: req.user });
// };
const { User, Vendor, Admin } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mailService = require('../services/emailService'); // your email sending logic
const verifyCaptcha = require('../middleware/verifyCaptcha');

const JWT_SECRET = process.env.JWT_SECRET || 'secretkey';

// ---------------------------
// REGISTER
// ---------------------------
exports.register = async (req, res) => {
    try {
        const { role, captchaToken } = req.body;
        if (!['user', 'vendor', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });

        // Verify captcha
        const isCaptchaValid = await verifyCaptcha(captchaToken);
        if (!isCaptchaValid) return res.status(400).json({ message: 'Captcha verification failed' });

        let account;
        if (role === 'user') {
            const { name, email, password, phone } = req.body;
            if (await User.findOne({ where: { email } })) return res.status(400).json({ message: 'Email exists' });
            account = await User.create({ name, email, password, phone, role });
        }
        if (role === 'vendor') {
            const { businessName, email, password, username } = req.body;
            if (await Vendor.findOne({ where: { email } })) return res.status(400).json({ message: 'Email exists' });
            account = await Vendor.create({ businessName, email, password, username });
        }
        if (role === 'admin') {
            const { name, email, password } = req.body;
            if (await Admin.findOne({ where: { email } })) return res.status(400).json({ message: 'Email exists' });
            account = await Admin.create({ name, email, password });
        }

        // Send welcome email
        await mailService.sendWelcomeEmail(account.email, account.name || account.businessName);

        return res.status(201).json({ message: `${role} registered successfully`, account });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// ---------------------------
// LOGIN (email/password)
// ---------------------------
exports.login = async (req, res) => {
    try {
        const { email, password, role, captchaToken } = req.body;
        const isCaptchaValid = await verifyCaptcha(captchaToken);
        if (!isCaptchaValid) return res.status(400).json({ message: 'Captcha failed' });

        let account;
        if (role === 'user') account = await User.findOne({ where: { email } });
        if (role === 'vendor') account = await Vendor.findOne({ where: { email } });
        if (role === 'admin') account = await Admin.findOne({ where: { email } });

        if (!account) return res.status(404).json({ message: 'Account not found' });

        const isMatch = await bcrypt.compare(password, account.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid password' });

        const token = jwt.sign({ id: account.id, role }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ message: 'Login successful', token, account });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// ---------------------------
// GOOGLE LOGIN
// ---------------------------
exports.googleLogin = async (req, res) => {
    try {
        const { email, googleId, role, name } = req.body;
        if (!['user', 'vendor', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });

        let account;
        if (role === 'user') account = await User.findOne({ where: { googleId } });
        if (role === 'vendor') account = await Vendor.findOne({ where: { googleId } });
        if (role === 'admin') account = await Admin.findOne({ where: { googleId } });

        if (!account) {
            if (role === 'user') account = await User.create({ name, email, googleId, role, isVerified: true });
            if (role === 'vendor') account = await Vendor.create({ businessName: name, email, googleId, username: name, isVerified: true });
            if (role === 'admin') account = await Admin.create({ name, email, googleId, isVerified: true });
        }

        const token = jwt.sign({ id: account.id, role }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ message: 'Login success', token, account });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// ---------------------------
// SEND OTP
// ---------------------------
exports.sendOtp = async (req, res) => {
    try {
        const { email, role } = req.body;
        if (!['user', 'vendor', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });

        let account;
        if (role === 'user') account = await User.findOne({ where: { email } });
        if (role === 'vendor') account = await Vendor.findOne({ where: { email } });
        if (role === 'admin') account = await Admin.findOne({ where: { email } });

        if (!account) return res.status(404).json({ message: 'Account not found' });

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpire = new Date(Date.now() + 10 * 60 * 1000);

        account.otp = otp;
        account.otpExpire = otpExpire;
        await account.save();

        await mailService.sendOtpEmail(email, otp);
        return res.json({ message: 'OTP sent', otpExpire });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// ---------------------------
// VERIFY OTP
// ---------------------------
exports.verifyOtp = async (req, res) => {
    try {
        const { email, role, otp } = req.body;
        if (!['user', 'vendor', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });

        let account;
        if (role === 'user') account = await User.findOne({ where: { email } });
        if (role === 'vendor') account = await Vendor.findOne({ where: { email } });
        if (role === 'admin') account = await Admin.findOne({ where: { email } });

        if (!account) return res.status(404).json({ message: 'Account not found' });

        if (account.otp !== otp || new Date() > account.otpExpire) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        account.otp = null;
        account.otpExpire = null;
        account.isVerified = true;
        await account.save();

        const token = jwt.sign({ id: account.id, role }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({ message: 'OTP verified, login success', token, account });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
