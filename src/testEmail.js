const transporter = require("./mailer");

(async () => {
    try {
        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: "recipient@example.com", // change to your test email
            subject: "Test Email",
            text: "Hello! This is a test email from Node.js backend.",
        });
        console.log("✅ Email sent successfully!");
    } catch (err) {
        console.error("❌ Error sending email:", err);
    }
})();
