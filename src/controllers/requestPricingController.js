
"use strict";

require("dotenv").config();
const { RequestPricing, Vendor, User, Notification } = require("../models");
const sendEmail = require("../utils/sendEmail");
const { createNotification } = require("../utils/globalNotification");
const cron = require("node-cron");
const razorpay = require("../utils/razorpay");
const { createInboxEntry } = require("./vendorInboxController");

// -------------------- 1. User creates request --------------------


exports.createRequest = async (req, res) => {
  try {
    const { vendorId, firstName, lastName, email, phone, eventDate, message } =
      req.body;

    const vendor = await Vendor.findByPk(vendorId);
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    const request = await RequestPricing.create({
      vendorId,
      userId: req.user.id,
      firstName,
      lastName,
      email,
      phone,
      eventDate,
      message,
    });
await createInboxEntry(request.vendorId, request.id);
    // Notify Vendor
    await createNotification({
      userId: vendorId, // vendor as recipient
      title: "New Request Received",
      message: `New request from ${firstName} ${lastName}`,
    });

    // Send vendor email with all details
    const vendorEmailHtml = `
  <div style="font-family: Arial, sans-serif; line-height:1.6; color:#333;">
    <h2 style="color:#6a1b9a;">📩 New Request Received</h2>
    <p>Hello <strong>${vendor.businessName}</strong>,</p>
    <p>You have received a new request on <strong>HappyWedz</strong>.</p>

    <h3 style="color:#444;">📝 Request Details:</h3>
    <table style="border-collapse: collapse; width:100%; max-width:600px;">
      <tr>
        <td style="border:1px solid #ddd; padding:8px;"><strong>Name</strong></td>
        <td style="border:1px solid #ddd; padding:8px;">${firstName} ${lastName}</td>
      </tr>
      <tr>
        <td style="border:1px solid #ddd; padding:8px;"><strong>Email</strong></td>
        <td style="border:1px solid #ddd; padding:8px;">${email}</td>
      </tr>
      <tr>
        <td style="border:1px solid #ddd; padding:8px;"><strong>Phone</strong></td>
        <td style="border:1px solid #ddd; padding:8px;">${phone}</td>
      </tr>
      <tr>
        <td style="border:1px solid #ddd; padding:8px;"><strong>Event Date</strong></td>
        <td style="border:1px solid #ddd; padding:8px;">${eventDate}</td>
      </tr>
      <tr>
        <td style="border:1px solid #ddd; padding:8px;"><strong>Message</strong></td>
        <td style="border:1px solid #ddd; padding:8px;">${
          message || "No message provided"
        }</td>
      </tr>
    </table>
    <p style="margin-top:20px;">Please login to your <a href="https://happywedz.com/vendor/dashboard" style="color:#6a1b9a; text-decoration:none;">vendor dashboard</a> to respond.</p>
    <p>Best regards,<br><strong>HappyWedz Team</strong></p>
  </div>
`;

    await sendEmail(vendor.email, "📩 New Request Received", vendorEmailHtml);

    // Notify Admins
    const admins = await User.findAll({ where: { role: "admin" } });
    for (const admin of admins) {
      await createNotification({
        userId: admin.id,
        title: "New Request Submitted",
        message: `User ${firstName} submitted a new request.`,
      });
      await sendEmail(
        admin.email,
        "New Request Submitted",
        `User ${firstName} ${lastName} submitted a new request for ${vendor.name}.`
      );
    }

    res.status(201).json({
      message: "Your request has been sent. Vendor will contact you soon.",
      request,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.sendQuotation = async (req, res) => {
  try {
    const authenticatedVendorId = req.vendor?.id || req.user?.id;
    if (!authenticatedVendorId) {
      return res.status(401).json({
        message: "Not authenticated as vendor",
        error: "MISSING_VENDOR_CONTEXT",
      });
    }
    const { requestId } = req.params; // requestId from URL
    const { price, currency, validTill, servicesIncluded, message } = req.body;

    // Fetch request including vendor info
    const request = await RequestPricing.findByPk(requestId, {
      include: [{ model: Vendor, as: "vendor" }],
    });

    if (!request) return res.status(404).json({ message: "Request not found" });

    // Only the assigned vendor can send quotation
    if (request.vendorId !== authenticatedVendorId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Normalize servicesIncluded to array of strings
    let normalizedServices = [];
    if (Array.isArray(servicesIncluded)) {
      normalizedServices = servicesIncluded.filter(Boolean).map(String);
    } else if (typeof servicesIncluded === "string") {
      normalizedServices = servicesIncluded
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }

    // Update request with quotation info
    request.quote = {
      price,
      currency,
      validTill,
      servicesIncluded: normalizedServices,
      message,
    };
    request.status = "replied";
    await request.save();

    // Notify user (if the request is tied to a registered user)
    if (request.userId) {
      try {
        const userRecord = await User.findByPk(request.userId);
        if (userRecord) {
          await createNotification({
            userId: userRecord.id,
            title: "Quotation Received",
            message: `Vendor ${request.vendor.businessName} has sent a quotation for your request.`,
          });
        }
      } catch (_) {}
    }

    // Email user with full quotation details
    const servicesListHtml =
      normalizedServices.length > 0
        ? `<ul style="padding-left:18px;">${normalizedServices
            .map((s) => `<li>${s}</li>`)
            .join("")}</ul>`
        : "<em>No services listed</em>";

    const userEmailHtml = `
        <div style="font-family: Arial, sans-serif; line-height:1.6; color:#333;">
            <h2 style="color:#6a1b9a;">📩 New Quotation Received</h2>
            <p>Hello <strong>${request.firstName} ${
      request.lastName
    }</strong>,</p>
            <p><strong>${
              request.vendor.businessName
            }</strong> has sent a quotation for your request.</p>

            <h3 style="margin-top:16px;">Quotation Details</h3>
            <table style="border-collapse: collapse; width:100%; max-width:600px;">
                <tr>
                    <td style="border:1px solid #ddd; padding:8px;"><strong>Price</strong></td>
                    <td style="border:1px solid #ddd; padding:8px;">${price} ${currency}</td>
                </tr>
                <tr>
                    <td style="border:1px solid #ddd; padding:8px;"><strong>Valid Till</strong></td>
                    <td style="border:1px solid #ddd; padding:8px;">${
                      validTill || "-"
                    }</td>
                </tr>
                <tr>
                    <td style="border:1px solid #ddd; padding:8px;"><strong>Vendor</strong></td>
                    <td style="border:1px solid #ddd; padding:8px;">${
                      request.vendor.businessName
                    } | ${request.vendor.email} | ${request.vendor.phone}</td>
                </tr>
                <tr>
                    <td style="border:1px solid #ddd; padding:8px;"><strong>Message</strong></td>
                    <td style="border:1px solid #ddd; padding:8px;">${
                      message || "No message provided"
                    }</td>
                </tr>
            </table>

            <h4 style="margin-top:16px;">Services Included</h4>
            ${servicesListHtml}

            <p style="margin-top:20px;">Please login to your <a href="https://happywedz.com/dashboard" style="color:#6a1b9a; text-decoration:none;">dashboard</a> to review and accept the quotation.</p>

            <p>Best regards,<br><strong>HappyWedz Team</strong></p>
        </div>
        `;

    // Send quotation to the email submitted in the original request form
    await sendEmail(request.email, "📩 Quotation Received", userEmailHtml);

    res.json({ message: "Quotation sent successfully", request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// -------------------- 3. Daily Reminder --------------------
cron.schedule("0 9 * * *", async () => {
  try {
    const pendingRequests = await RequestPricing.findAll({
      where: { status: "replied" },
    });
    for (const reqItem of pendingRequests) {
      const user = await User.findByPk(reqItem.userId);
      const vendor = await Vendor.findByPk(reqItem.vendorId);
      if (user && vendor) {
        await sendEmail(
          user.email,
          "Reminder: Quotation Pending",
          `Please accept the quotation from ${vendor.businessName}.`
        );
      }
    }
  } catch (err) {
    console.error("Reminder cron error:", err);
  }
});

// -------------------- 4. User accepts quotation --------------------
exports.acceptQuotation = async (req, res) => {
  try {
    const { requestId } = req.params;
    const request = await RequestPricing.findByPk(requestId);
    if (!request) return res.status(404).json({ message: "Request not found" });
    if (request.userId !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    request.status = "accepted";
    await request.save();

    await createNotification({
      userId: request.vendorId,
      title: "Request Accepted",
      message: "User has accepted your quotation.",
    });

    res.json({ message: "Quotation accepted. Proceed to booking.", request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
exports.getUserQuotations = async (req, res) => {
  try {
    const quotations = await RequestPricing.findAll({
      where: { userId: req.user.id },
      include: [{ model: Vendor, as: "vendor" }],
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      count: quotations.length,
      quotations,
    });
  } catch (err) {
    console.error("getUserQuotations error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// -------------------- 5. Razorpay order --------------------
exports.createRazorpayOrder = async (req, res) => {
  try {
    const { requestId, amount } = req.body;
    if (!requestId || !amount)
      return res
        .status(400)
        .json({ success: false, message: "requestId and amount are required" });

    const options = {
      amount: Number(amount) * 100,
      currency: "INR",
      receipt: `receipt_${requestId}`,
    };
    const order = await razorpay.orders.create(options);

    res.json({ success: true, order });
  } catch (err) {
    console.error("Razorpay order creation error:", err);
    res.status(500).json({
      success: false,
      message: "Razorpay order creation failed",
      error: err.message,
    });
  }
};

// -------------------- 6. Confirm payment --------------------
exports.confirmPayment = async (req, res) => {
  try {
    const { requestId, paymentId, paymentStatus } = req.body;
    const request = await RequestPricing.findByPk(requestId);
    if (!request) return res.status(404).json({ message: "Request not found" });

    request.paymentStatus = paymentStatus;
    request.status = "booked";
    await request.save();

    await createNotification({
      userId: request.vendorId,
      title: "Booking Confirmed",
      message: "User has completed payment.",
    });

    const admins = await User.findAll({ where: { role: "admin" } });
    for (const admin of admins) {
      await createNotification({
        userId: admin.id,
        title: "Booking Confirmed",
        message: `User ${request.firstName} completed booking.`,
      });
    }

    res.json({ message: "Payment successful and booking confirmed", request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// -------------------- 7. User Dashboard --------------------
exports.getUserBookings = async (req, res) => {
  try {
    const requests = await RequestPricing.findAll({
      where: { userId: req.user.id },
      include: [{ model: SubVendor, as: "vendor" }],
    });
    res.json({ success: true, count: requests.length, requests });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// -------------------- 8. Vendor Dashboard --------------------
exports.getVendorLeads = async (req, res) => {
  try {
    const requests = await RequestPricing.findAll({
      where: { vendorId: req.vendor.id },
      include: [{ model: User, as: "user" }],
    });
    res.json({ success: true, count: requests.length, requests });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// -------------------- 9. Admin Dashboard --------------------
exports.getAdminLeads = async (req, res) => {
  try {
    const requests = await RequestPricing.findAll({
      include: [
        { model: User, as: "user" },
        { model: SubVendor, as: "vendor" },
      ],
    });
    res.json({
      success: true,
      totalRequests: requests.length,
      bookedCount: requests.filter((r) => r.status === "booked").length,
      pendingCount: requests.filter((r) => r.status === "pending").length,
      requests,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// -------------------- 10. Get all requests --------------------
// exports.getRequests = async (req, res) => {
//   try {
//     const requests = await RequestPricing.findAll({
//       order: [["createdAt", "DESC"]],
//     });
//     res.json({ success: true, requests });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// };

exports.getRequests = async (req, res) => {
  try {
    const { count, rows } = await RequestPricing.findAndCountAll({
      order: [["createdAt", "DESC"]],
    });

    res.json({
      success: true,
      totalLeads: count, // 👈 total leads count
      requests: rows, // 👈 actual data
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};