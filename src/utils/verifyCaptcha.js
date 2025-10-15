// const axios = require("axios");

// const verifyCaptcha = async (captchaToken) => {
//     const secretKey = process.env.RECAPTCHA_SECRET; // set in .env
//     const url = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${captchaToken}`;

//     try {
//         const response = await axios.post(url);
//         return response.data.success;
//     } catch (err) {
//         console.error("Captcha verification failed:", err);
//         return false;
//     }
// };

// module.exports = verifyCaptcha;
const verifyCaptcha = async (captchaToken) => {
    // ✅ TEMPORARY: skip captcha verification in development
    if (process.env.NODE_ENV === "development") return true;

    if (!captchaToken) return false;

    try {
        const response = await axios.post(
            `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${captchaToken}`
        );
        return response.data.success;
    } catch (err) {
        console.error("Captcha verification failed:", err);
        return false;
    }
};
