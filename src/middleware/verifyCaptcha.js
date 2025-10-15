// const axios = require("axios");

// const verifyCaptcha = async (req, res, next) => {
//     try {
//         const { captchaToken } = req.body;
//         if (!captchaToken) return res.status(400).json({ error: "Captcha required" });

//         const secret = process.env.RECAPTCHA_SECRET_KEY;
//         const response = await axios.post(
//             `https://www.google.com/recaptcha/api/siteverify?secret=${secret}&response=${captchaToken}`
//         );

//         if (!response.data.success) return res.status(400).json({ error: "Captcha failed" });
//         next();
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Captcha verification error" });
//     }
// };
// const axios = require('axios');

// const verifyCaptcha = async (req, res, next) => {
//     // ✅ check if req.body exists
//     if (!req.body) {
//         return res.status(400).json({ message: 'Request body is missing' });
//     }

//     const { captchaToken, status } = req.body;

//     // set default if missing
//     if (!status) {
//         req.body.status = 'pending';
//     }

//     if (!captchaToken) {
//         return res.status(400).json({ message: 'Captcha token is required' });
//     }

//     try {
//         const secret = process.env.RECAPTCHA_SECRET_KEY;
//         const response = await axios.post(
//             `https://www.google.com/recaptcha/api/siteverify?secret=${secret}&response=${captchaToken}`
//         );

//         if (!response.data.success) {
//             return res.status(400).json({ message: 'Captcha verification failed' });
//         }

//         next();
//     } catch (err) {
//         return res.status(500).json({ message: 'Captcha verification error', error: err.message });
//     }
// };

// module.exports = verifyCaptcha;


// module.exports = verifyCaptcha;
// const axios = require("axios");

// const verifyCaptcha = async (req, res, next) => {
//     try {
//         // Safe destructuring using optional chaining
//         const captchaToken = req.body?.captchaToken;
//         const status = req.body?.status;

//         if (!captchaToken) {
//             return res.status(400).json({ message: "Captcha token is required" });
//         }

//         // Optional: check status if your app requires it
//         if (!status) {
//             return res.status(400).json({ message: "Status is required" });
//         }

//         // Verify captcha with Google API
//         const response = await axios.post(
//             `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${captchaToken}`
//         );

//         if (!response.data.success) {
//             return res.status(400).json({ message: "Captcha verification failed" });
//         }

//         next();
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: "Server error", error: error.message });
//     }
// };

// module.exports = verifyCaptcha;
// src/middleware/verifyCaptcha.js
// const fetch = require("node-fetch");

// async function verifyCaptcha(req, res, next) {
//     // ✅ Add this at the top:
//     if (process.env.SKIP_CAPTCHA === "true") {
//         return next(); // skip verification for Postman/testing
//     }

//     const { captchaToken } = req.body;

//     if (!captchaToken) {
//         return res.status(400).json({ message: "Captcha token missing" });
//     }

//     try {
//         const response = await fetch(
//             `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${captchaToken}`,
//             { method: "POST" }
//         );
//         const data = await response.json();
//         if (!data.success) {
//             return res.status(400).json({ message: "Captcha verification failed" });
//         }
//         next();
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Server error" });
//     }
// }

// module.exports = verifyCaptcha;
const fetch = require("node-fetch");

async function verifyCaptcha(req, res, next) {
    if (process.env.SKIP_CAPTCHA === "true") return next(); // allow Postman/testing

    const { captchaToken } = req.body || {}; // safe destructuring
    if (!captchaToken) return res.status(400).json({ message: "Captcha token missing" });

    try {
        const response = await fetch(
            `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${captchaToken}`,
            { method: "POST" }
        );
        const data = await response.json();
        if (!data.success) return res.status(400).json({ message: "Captcha verification failed" });
        next(); // ✅ pass to next middleware/controller
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error", error: err.message });
    }
}

module.exports = verifyCaptcha;
