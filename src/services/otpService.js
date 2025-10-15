const { Op } = require("sequelize");
const { Vendor, User } = require("../models"); // adjust imports based on where OTP fields are

// Generate 6-digit OTP and save to DB
exports.generateOTP = async (id, email, model = "User") => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    let Model = model === "Vendor" ? Vendor : User;

    await Model.update(
        { otp, otpExpiresAt: expiry },
        { where: { id } }
    );

    console.log(`OTP for ${email}: ${otp}`);
    return otp;
};

// Verify OTP
exports.verifyOTP = async (id, otp, model = "User") => {
    let Model = model === "Vendor" ? Vendor : User;
    const record = await Model.findOne({
        where: {
            id,
            otp,
            otpExpiresAt: { [Op.gt]: new Date() }
        }
    });
    return !!record;
};
