// const db = require('../models');
// const { Quotation, User, Vendor, RequestPricing } = db;
// const { sendMail } = require('../utils/sendEmail');
// const pdf = require('pdfkit');
// const fs = require('fs');

// // ================= CREATE QUOTATION (Vendor sends) =================
// exports.createQuotation = async (req, res) => {
//     try {
//         const vendorId = req.user.id; // logged-in vendor
//         const { requestId, items, total, venueId } = req.body;

//         // Check request exists
//         const request = await RequestPricing.findByPk(requestId);
//         if (!request) return res.status(404).json({ message: 'Request not found' });
//         if (request.vendorId !== vendorId) return res.status(403).json({ message: 'Not authorized for this request' });

//         const quotation = await Quotation.create({
//             requestId,
//             userId: request.userId,
//             vendorId,
//             venueId: venueId || null,
//             items,
//             total,
//             status: 'sent'
//         });

//         // Generate PDF invoice
//         const filePath = `./invoices/quotation_${quotation.id}.pdf`;
//         const doc = new pdf();
//         doc.pipe(fs.createWriteStream(filePath));
//         doc.fontSize(20).text(`Invoice for Request #${requestId}`, { align: 'center' });
//         doc.moveDown();
//         doc.text(`Vendor: ${vendorId}`);
//         doc.text(`User: ${request.userId}`);
//         doc.text('Items:');
//         items.forEach((i, idx) => doc.text(`${idx + 1}. ${i.name} - ${i.qty} x ${i.price}`));
//         doc.text(`Total: ${total}`);
//         doc.end();

//         // Send email to user
//         const user = await User.findByPk(request.userId);
//         await sendMail({
//             to: user.email,
//             subject: 'New Quotation Received',
//             html: `<p>Dear ${user.name},<br>Your quotation is ready. Please find the attached invoice.</p>`,
//             attachments: [{ filename: `quotation_${quotation.id}.pdf`, path: filePath }]
//         });

//         res.json({ message: 'Quotation sent successfully', quotation });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: 'Server error' });
//     }
// };

// // ================= LIST QUOTATIONS FOR USER =================
// exports.listUserQuotations = async (req, res) => {
//     try {
//         const userId = req.user.id;
//         const quotations = await Quotation.findAll({
//             where: { userId },
//             include: [{ model: Vendor, attributes: ['id', 'businessName', 'email'] }],
//             order: [['createdAt', 'DESC']]
//         });
//         res.json({ quotations });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: 'Server error' });
//     }
// };

// // ================= LIST QUOTATIONS FOR VENDOR =================
// exports.listVendorQuotations = async (req, res) => {
//     try {
//         const vendorId = req.user.id;
//         const quotations = await Quotation.findAll({
//             where: { vendorId },
//             include: [{ model: User, attributes: ['id', 'name', 'email'] }],
//             order: [['createdAt', 'DESC']]
//         });
//         res.json({ quotations });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: 'Server error' });
//     }
// };
// const { Quotation, User, Vendor } = require('../models');
// const PDFDocument = require('pdfkit');
// const { sendMail } = require('../utils/sendEmail');
// const fs = require('fs');
// const path = require('path');

// // Vendor replies to user request & creates quotation
// async function replyQuotation(req, res) {
//     try {
//         const vendorId = req.user.id; // vendor logged in
//         const { userId, items, total } = req.body;

//         if (!userId || !items || !total)
//             return res.status(400).json({ message: "Missing required fields" });

//         const quotation = await Quotation.create({
//             vendorId,
//             userId,
//             items,
//             total,
//             status: "sent"
//         });

//         // Generate PDF invoice
//         const doc = new PDFDocument();
//         const fileName = `invoice_${quotation.id}.pdf`;
//         const filePath = path.join(__dirname, '../uploads/invoices', fileName);

//         // Ensure folder exists
//         fs.mkdirSync(path.dirname(filePath), { recursive: true });
//         doc.pipe(fs.createWriteStream(filePath));

//         doc.fontSize(20).text("Wedding Quotation / Invoice", { align: "center" });
//         doc.moveDown();

//         items.forEach((item, idx) => {
//             doc.fontSize(14).text(`${idx + 1}. ${item.name} - ${item.qty} x ${item.price}`);
//         });

//         doc.moveDown();
//         doc.fontSize(16).text(`Total: ${total}`, { bold: true });
//         doc.end();

//         // Send mail to user
//         const user = await User.findByPk(userId);
//         if (user) {
//             await sendMail({
//                 to: user.email,
//                 subject: `Quotation from Vendor`,
//                 html: `<p>Dear ${user.name},<br>Your vendor has sent a quotation. Please find attached invoice.</p>`,
//                 attachments: [{ filename: fileName, path: filePath }]
//             });
//         }

//         // Send mail to admin
//         await sendMail({
//             to: process.env.ADMIN_EMAIL,
//             subject: `New Quotation Sent`,
//             html: `<p>Vendor ${vendorId} sent quotation to user ${userId}</p>`,
//             attachments: [{ filename: fileName, path: filePath }]
//         });

//         res.json({ message: "Quotation sent successfully", quotation });
//     } catch (err) {
//         console.error("ReplyQuotation Error:", err);
//         res.status(500).json({ message: "Server error" });
//     }
// }

// // Optional: Vendor just sends quotation (similar)
// async function sendQuotation(req, res) {
//     return replyQuotation(req, res); // re-use same logic
// }

// module.exports = {
//     replyQuotation,
//     sendQuotation
// };
const { Quotation, User, Vendor } = require('../models');
const PDFDocument = require('pdfkit');
const { sendMail } = require('../utils/sendEmail');
const fs = require('fs');
const path = require('path');

// ==========================
// Vendor replies to a user request & creates quotation
// ==========================
async function replyQuotation(req, res) {
    try {
        const vendorId = req.user.id; // vendor logged in
        const { userId, items, total, message } = req.body;

        if (!userId || !items || !total)
            return res.status(400).json({ message: "Missing required fields" });

        // 1️⃣ Create quotation record
        const quotation = await Quotation.create({
            vendorId,
            userId,
            items,
            total,
            status: "sent",
            message: message || null
        });

        // 2️⃣ Generate PDF invoice
        const doc = new PDFDocument();
        const fileName = `invoice_${quotation.id}.pdf`;
        const filePath = path.join(__dirname, '../uploads/invoices', fileName);

        // Ensure invoices folder exists
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        doc.pipe(fs.createWriteStream(filePath));

        doc.fontSize(20).text("Wedding Quotation / Invoice", { align: "center" });
        doc.moveDown();
        doc.fontSize(14).text(`Quotation ID: ${quotation.id}`);
        doc.fontSize(14).text(`Vendor ID: ${vendorId}`);
        doc.fontSize(14).text(`User ID: ${userId}`);
        doc.moveDown();

        items.forEach((item, idx) => {
            doc.fontSize(14).text(`${idx + 1}. ${item.name} - ${item.qty} x ${item.price}`);
        });

        doc.moveDown();
        doc.fontSize(16).text(`Total: ${total}`, { bold: true });
        if (message) {
            doc.moveDown();
            doc.fontSize(14).text(`Message from Vendor: ${message}`);
        }

        doc.end();

        // 3️⃣ Send email to user
        const user = await User.findByPk(userId);
        if (user) {
            await sendMail({
                to: user.email,
                subject: `Quotation from Vendor`,
                html: `<p>Dear ${user.name},<br>Your vendor has sent a quotation. Please find attached invoice.</p>`,
                attachments: [{ filename: fileName, path: filePath }]
            });
        }

        // 4️⃣ Send email to admin
        await sendMail({
            to: process.env.ADMIN_EMAIL,
            subject: `New Quotation Sent`,
            html: `<p>Vendor ID: ${vendorId} sent quotation ID: ${quotation.id} to User ID: ${userId}</p>`,
            attachments: [{ filename: fileName, path: filePath }]
        });

        res.json({ message: "Quotation sent successfully", quotation });
    } catch (err) {
        console.error("ReplyQuotation Error:", err);
        res.status(500).json({ message: "Server error" });
    }
}

// ==========================
// Optional: Vendor just sends quotation (alias function)
// ==========================
async function sendQuotation(req, res) {
    return replyQuotation(req, res);
}

module.exports = {
    replyQuotation,
    sendQuotation
};
