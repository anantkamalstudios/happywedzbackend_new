

// const nodemailer = require("nodemailer");

// // ✅ Create transporter using .env SMTP credentials
// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST,
//   port: Number(process.env.SMTP_PORT) || 587,
//   secure: process.env.SMTP_SECURE === "true", // false for 587
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS,
//   },
// });

// // ✅ Safe email sender
// exports.sendMail = async (to, subject, html) => {
//   try {
//     const info = await transporter.sendMail({
//       from: `"HappyWedz" <${process.env.SMTP_USER}>`,
//       to,
//       subject,
//       html,
//     });
//     console.log("📧 Email sent:", info.messageId);
//     return true;
//   } catch (err) {
//     console.error("❌ Email send error:", err.message);
//     return false; // don’t crash system
//   }
// };

// // ✅ Email templates
// exports.templates = {
//   registration: (name, email, password) => `
//     <h2>Welcome to HappyWedz, ${name} 🎉</h2>
//     <p>Your registration was successful. Here are your login details:</p>
//     <ul>
//       <li><strong>Email:</strong> ${email}</li>
//       <li><strong>Password:</strong> ${password || "Set via Google/OTP"}</li>
//     </ul>
//     <p>You can now log in and start using our services.</p>
//     <p>Thank you,<br/>HappyWedz Team</p>
//   `,
// };











const nodemailer = require("nodemailer");

// ✅ Create transporter using .env SMTP credentials
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// ✅ Safe email sender
exports.sendMail = async (to, subject, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"HappyWedz" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
    console.log("📧 Email sent:", info.messageId);
    return true;
  } catch (err) {
    console.error("❌ Email send error:", err.message);
    return false; // don’t crash system
  }
};

// ✅ Email templates
exports.templates = {
  registration: (name, email, password) => `
    <h2>Welcome to HappyWedz, ${name} 🎉</h2>
    <p>Your registration was successful. Here are your login details:</p>
    <ul>
      <li><strong>Email:</strong> ${email}</li>
      <li><strong>Password:</strong> ${password || "Set via Google/OTP"}</li>
    </ul>
    <p>You can now log in and start using our services.</p>
    <p>Thank you,<br/>HappyWedz Team</p>
  `,
//   adminRegistration: (name , email, password) => `
//     <h2>Admin Account Created, ${name}</h2>
//     <p>Your admin account has been successfully created.</p>
//     <ul>
//       <li><strong>Email:</strong> ${email}</li>
//       <li><strong>Password:</strong> ${password || "Set via Google/OTP"}</li>
//     </ul>
//     <p>You can now log in using your email and password.</p>
//     <p>Thank you,<br/>HappyWedz Team</p>
//   `,
adminRegistration: (name, email, password) => `
    <div style="font-family: Arial, sans-serif; line-height:1.6; color:#333;">
      <h2 style="color:#4CAF50;">Welcome to HappyWedz, ${name} 🎉</h2>
      <p>Your admin account has been successfully created.</p>
      
      <table style="width:100%; max-width:600px; border-collapse:collapse; margin:20px 0;">
        <tr>
          <td style="background:#f4f4f4; padding:10px; border:1px solid #ddd;"><strong>Email:</strong></td>
          <td style="padding:10px; border:1px solid #ddd;">${email}</td>
        </tr>
        <tr>
          <td style="background:#f4f4f4; padding:10px; border:1px solid #ddd;"><strong>Password:</strong></td>
          <td style="padding:10px; border:1px solid #ddd;">${password}</td>
        </tr>
      </table>

      <p>You can now access your dashboard using the link below:</p>

      <p>
        <a href="https://happywedz.com/admin/dashboard" style="display:inline-block; padding:10px 20px; color:#fff; background:#4CAF50; text-decoration:none; border-radius:5px;">
          Go to Dashboard
        </a>
      </p>

      <p>For security, we recommend changing your password after first login.</p>
      <p>Thank you,<br/>HappyWedz Team</p>
    </div>
  `,

};
