// const axios = require("axios");

// exports.verifyCaptcha = async (captchaToken) => {
//     try {
//         const secretKey = process.env.RECAPTCHA_SECRET; // put in .env
//         const url = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${captchaToken}`;

//         const response = await axios.post(url);
//         return response.data.success;
//     } catch (err) {
//         console.error("Captcha verification failed:", err.message);
//         return false;
//     }
// };
// src/services/captchaService.js
const axios = require("axios");

exports.verifyCaptcha = async (token) => {
    if (!token) return false;

    // For development: accept a test token
    if (token === "test-captcha-token") {
        return true;
    }

    try {
        const response = await axios.post(
            `https://www.google.com/recaptcha/api/siteverify`,
            null,
            {
                params: {
                    secret: process.env.RECAPTCHA_SECRET_KEY,
                    response: token,
                },
            }
        );
        return response.data.success;
    } catch (err) {
        console.error("Captcha verification error", err);
        return false;
    }
};
