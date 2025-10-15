// const db = require("../models");
// const ResetPassword = db.ResetPassword;
// const User = db.User; // Your User model
// const crypto = require("crypto");
// const bcrypt = require("bcrypt");
// const sendEmail = require("../utils/sendEmail"); // Email helper

// // Request password reset
// exports.forgotPassword = async (req, res) => {
//     const { email } = req.body;
//     try {
//         const user = await User.findOne({ where: { email } });
//         if (!user) return res.status(404).json({ message: "User not found" });

//         // Generate token
//         const token = crypto.randomBytes(20).toString("hex");

//         // Create record in reset_passwords
//         await ResetPassword.create({
//             userId: user.id,
//             resetPasswordToken: token,
//             resetPasswordExpires: Date.now() + 3600000, // 1 hour
//         });

//         // Send email
//         const resetUrl = `http://localhost:4000/reset-password/${token}`;
//         await sendEmail({
//             to: user.email,
//             subject: "Password Reset",
//             text: `Reset your password: ${resetUrl}`,
//         });

//         res.json({ message: "Password reset link sent to your email" });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Server error" });
//     }
// };

// // Reset password
// exports.resetPassword = async (req, res) => {
//     const { token, password } = req.body;
//     try {
//         const record = await ResetPassword.findOne({
//             where: {
//                 resetPasswordToken: token,
//                 resetPasswordExpires: { [db.Sequelize.Op.gt]: Date.now() },
//                 isUsed: false,
//             },
//             include: [{ model: User, as: "user" }],
//         });

//         if (!record) return res.status(400).json({ message: "Invalid or expired token" });

//         // Hash new password
//         const salt = await bcrypt.genSalt(10);
//         record.user.password = await bcrypt.hash(password, salt);
//         await record.user.save();

//         // Mark token as used
//         record.isUsed = true;
//         await record.save();

//         res.json({ message: "Password updated successfully" });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Server error" });
//     }
// };
const db = require("../models");
const ResetPassword = db.ResetPassword;
const User = db.User;
const crypto = require("crypto");
const bcrypt = require("bcrypt");
const sendEmail = require("../utils/sendEmail");

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(404).json({ message: "User not found" });

        const token = crypto.randomBytes(20).toString("hex");

        await ResetPassword.create({
            userId: user.id,
            resetPasswordToken: token,
            resetPasswordExpires: Date.now() + 3600000,
        });

        const resetUrl = `http://localhost:4000/reset-password/${token}`;
        await sendEmail({
            to: user.email,
            subject: "Password Reset",
            text: `Reset your password: ${resetUrl}`,
        });

        res.json({ message: "Password reset link sent to your email" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { token, password } = req.body;
        const record = await ResetPassword.findOne({
            where: {
                resetPasswordToken: token,
                resetPasswordExpires: { [db.Sequelize.Op.gt]: Date.now() },
                isUsed: false,
            },
            include: [{ model: User, as: "user" }],
        });

        if (!record) return res.status(400).json({ message: "Invalid or expired token" });

        const salt = await bcrypt.genSalt(10);
        record.user.password = await bcrypt.hash(password, salt);
        await record.user.save();

        record.isUsed = true;
        await record.save();

        res.json({ message: "Password updated successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
