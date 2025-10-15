// utils/razorpay.js
require("dotenv").config();
const Razorpay = require("razorpay");

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    console.error("❌ Missing Razorpay environment variables in .env");
}

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// console.log("✅ Razorpay initialized with key:", process.env.RAZORPAY_KEY_ID);

module.exports = razorpay;
