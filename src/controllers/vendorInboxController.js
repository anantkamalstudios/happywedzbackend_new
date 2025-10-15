const { VendorInbox, RequestPricing, User, Vendor } = require("../models");
const sendEmail = require("../utils/sendEmail");
const { Op } = require("sequelize");
// ------------------ GET Vendor Inbox ------------------
// exports.getVendorInbox = async (req, res) => {
//   try {
//     const vendorId = req.vendor.id;
//     const { filter } = req.query; // unread, read, archived, pending, replied, booked, discarded

//     const where = { vendorId };
//     const lowerCaseFilter = filter ? filter.toLowerCase() : null; // Inbox filters

//     if (lowerCaseFilter === "unread") where.isRead = false;
//     if (lowerCaseFilter === "read") where.isRead = true;
//     if (lowerCaseFilter === "archived") where.isArchived = true;

//     const includeRequest = {
//       model: RequestPricing,
//       as: "request",
//       include: [
//         {
//           model: User,
//           as: "user",
//           attributes: ["id", "name", "email", "phone"],
//         },
//       ],
//     };

//     const requestStatusFilters = ["pending", "replied", "booked", "declined"];
//     if (requestStatusFilters.includes(lowerCaseFilter)) {
//       includeRequest.where = { status: lowerCaseFilter };
//     } else if (lowerCaseFilter === "discarded") {
//       includeRequest.where = { status: "declined" };
//     }

//     const inbox = await VendorInbox.findAll({
//       where,
//       include: [includeRequest],
//       order: [["createdAt", "DESC"]],
//     }); // Counts for badges

//     const totalInbox = await VendorInbox.count({
//       where: { vendorId, isArchived: false },
//     });
//     const unreadCount = await VendorInbox.count({
//       where: { vendorId, isRead: false, isArchived: false },
//     });
//     const archivedCount = await VendorInbox.count({
//       where: { vendorId, isArchived: true },
//     });

//     res.json({ success: true, inbox, totalInbox, unreadCount, archivedCount });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// };

// ------------------ GET Vendor Inbox ------------------
exports.getVendorInbox = async (req, res) => {
  try {
    const vendorId = req.vendor.id;
    const { filter } = req.query; // unread, read, archived, pending, replied, booked, discarded

    const where = { vendorId };
    const lowerCaseFilter = filter ? filter.toLowerCase() : null; // Inbox filters

    if (lowerCaseFilter === "unread") where.isRead = false;
    if (lowerCaseFilter === "read") where.isRead = true;
    if (lowerCaseFilter === "archived") where.isArchived = true;

    const includeRequest = {
      model: RequestPricing,
      as: "request",
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "name", "email", "phone"],
        },
      ],
      required: true, // Ensure we only get inbox entries with a valid request
    };

    const requestStatusFilters = ["pending", "replied", "booked", "declined"];
    if (requestStatusFilters.includes(lowerCaseFilter)) {
      includeRequest.where = { status: lowerCaseFilter };
    } else if (lowerCaseFilter === "discarded") {
      includeRequest.where = { status: "declined" };
    }

    const inbox = await VendorInbox.findAll({
      where,
      include: [includeRequest],
      order: [["createdAt", "DESC"]],
    }); // Counts for badges (existing)

    const totalInbox = await VendorInbox.count({
      where: { vendorId, isArchived: false },
    });
    const unreadCount = await VendorInbox.count({
      where: { vendorId, isRead: false, isArchived: false },
    });
    const archivedCount = await VendorInbox.count({
      where: { vendorId, isArchived: true },
    });

    // ------------------ NEW STATUS COUNTS ------------------
    const bookedCount = await VendorInbox.count({
      where: { vendorId, isArchived: false },
      include: [
        {
          model: RequestPricing,
          as: "request",
          where: { status: "booked" },
          required: true,
        },
      ],
    });

    const declinedCount = await VendorInbox.count({
      where: { vendorId, isArchived: false },
      include: [
        {
          model: RequestPricing,
          as: "request",
          where: { status: "declined" },
          required: true,
        },
      ],
    });
    // ------------------ END NEW STATUS COUNTS ------------------

    res.json({
      success: true,
      inbox,
      totalInbox,
      unreadCount,
      archivedCount,
      // Include new counts in the response
      bookedCount,
      declinedCount,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ... (rest of your controller functions: markAsRead, toggleArchive, updateRequestStatus, etc.)

// ------------------ MARK AS READ ------------------
exports.markAsRead = async (req, res) => {
  try {
    const vendorId = req.vendor.id;
    const { inboxId } = req.params;

    const lead = await VendorInbox.findByPk(inboxId);
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    if (lead.vendorId !== vendorId)
      return res.status(403).json({ message: "Not authorized" });

    lead.isRead = true;
    await lead.save();

    res.json({ success: true, message: "Marked as read", lead });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------ ARCHIVE / UNARCHIVE ------------------
exports.toggleArchive = async (req, res) => {
  try {
    const vendorId = req.vendor.id;
    const { inboxId } = req.params;

    const lead = await VendorInbox.findByPk(inboxId);
    if (!lead) return res.status(404).json({ message: "Lead not found" });
    if (lead.vendorId !== vendorId)
      return res.status(403).json({ message: "Not authorized" });

    lead.isArchived = !lead.isArchived;
    await lead.save();

    res.json({
      success: true,
      message: lead.isArchived ? "Lead archived" : "Lead restored",
      lead,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------ UPDATE REQUEST STATUS (NEW FUNCTION) ------------------

exports.updateRequestStatus = async (req, res) => {
  try {
    const vendorId = req.vendor.id;
    const { requestId } = req.params;
    const { newStatus } = req.body;

    const allowedStatuses = ["booked", "declined", "pending", "replied"];

    if (!newStatus || !allowedStatuses.includes(newStatus)) {
      return res.status(400).json({
        success: false,
        message: `Invalid or missing status. Must be one of: ${allowedStatuses.join(
          ", "
        )}`,
      });
    }

    // 1. Find the RequestPricing record AND include related User and Vendor data
    const request = await RequestPricing.findByPk(requestId);

    // 2. Validation (unchanged)
    if (!request) {
      return res
        .status(404)
        .json({ success: false, message: "Pricing request not found" });
    }
    if (request.vendorId !== vendorId) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to modify this request",
      });
    }

    // 3. Update the status (unchanged)
    request.status = newStatus;
    await request.save();

    // Optional: Mark the corresponding inbox entry as read (unchanged)
    await VendorInbox.update(
      { isRead: true },
      { where: { vendorId, requestId } }
    );

    // ------------------ NEW EMAIL NOTIFICATION LOGIC ------------------

    // Fetch related User and Vendor data for the email template
    const user = await User.findByPk(request.userId);
    const vendor = await Vendor.findByPk(vendorId);

    if (user && vendor) {
      let emailSubject;
      let emailHtml;

      switch (newStatus) {
        case "booked":
          emailSubject = `🎉 Confirmation: Your Booking with ${vendor.businessName} is Confirmed!`;
          emailHtml = generateBookingConfirmationEmail(request, vendor);
          break;
        case "declined":
          emailSubject = `🚫 Update: Request for ${vendor.businessName} has been Declined`;
          emailHtml = generateDeclinedEmail(request, vendor);
          break;
        case "replied":
          // Assuming 'replied' is set when a quote is sent, no email needed for vendor manually setting this.
          // If vendor uses this for general communication, a simple email might be useful.
          emailSubject = `✅ Update: Your Request Status from ${vendor.businessName}`;
          emailHtml = generateGenericUpdateEmail(
            request,
            vendor,
            "The vendor is following up on your request."
          );
          break;
        default:
          // 'pending' or other status changes might not warrant an email
          break;
      }

      if (emailHtml) {
        // Send email to the user (using the email from the request or the User model)
        const recipientEmail = request.email || user.email;
        await sendEmail(recipientEmail, emailSubject, emailHtml);
      }
    }
    // ------------------ END NEW EMAIL NOTIFICATION LOGIC ------------------

    // 4. Send success response (unchanged)
    res.json({
      success: true,
      message: `Pricing request status updated to: ${newStatus}`,
      request,
    });
  } catch (err) {
    console.error("Error updating request status:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------ EMAIL TEMPLATE FUNCTIONS ------------------

const generateBookingConfirmationEmail = (request, vendor) => {
  return `
        <div style="font-family: Arial, sans-serif; line-height:1.6; color:#333;">
            <h2 style="color:#28a745;">Booking Confirmed! 🎉</h2>
            <p>Dear ${request.firstName} ${request.lastName},</p>
            <p>Great news! <strong>${vendor.businessName}</strong> has confirmed your booking for your event on **${request.eventDate}**.</p>
            <p><strong>Next Steps:</strong></p>
            <ul style="padding-left: 20px;">
                <li>The vendor will be in touch shortly to finalize contract details.</li>
                <li>Please check your dashboard for any contract or payment links.</li>
            </ul>
            <p style="margin-top:20px;">For any immediate questions, please contact the vendor directly:</p>
            <p><strong>Vendor Contact:</strong> ${vendor.businessName} (${vendor.email})</p>
            <p>Best regards,<br><strong>HappyWedz Team</strong></p>
        </div>
    `;
};

const generateDeclinedEmail = (request, vendor) => {
  return `
        <div style="font-family: Arial, sans-serif; line-height:1.6; color:#333;">
            <h2 style="color:#dc3545;">Request Update 💔</h2>
            <p>Dear ${request.firstName} ${request.lastName},</p>
            <p>We are writing to let you know that <strong>${vendor.businessName}</strong> has declined or is unable to fulfill your request for the event on **${request.eventDate}** at this time.</p>
            <p>We apologize for any inconvenience this may cause.</p>
            <p><strong>What you can do next:</strong></p>
            <ul style="padding-left: 20px;">
                <li>Please browse our site to find other great vendors for your event.</li>
                <li>You can submit a new request to other businesses on your dashboard.</li>
            </ul>
            <p>Best regards,<br><strong>HappyWedz Team</strong></p>
        </div>
    `;
};

const generateGenericUpdateEmail = (request, vendor, customMessage) => {
  return `
        <div style="font-family: Arial, sans-serif; line-height:1.6; color:#333;">
            <h2 style="color:#6a1b9a;">Request Status Update</h2>
            <p>Dear ${request.firstName} ${request.lastName},</p>
            <p>There has been an update to your request with <strong>${
              vendor.businessName
            }</strong> for your event on **${request.eventDate}**.</p>
            <p><strong>Status:</strong> <span style="font-weight: bold; color: #6a1b9a;">${request.status.toUpperCase()}</span></p>
            <p>${customMessage}</p>
            <p style="margin-top:20px;">Please login to your <a href="YOUR_DASHBOARD_LINK" style="color:#6a1b9a; text-decoration:none;">dashboard</a> for more details.</p>
            <p>Best regards,<br><strong>HappyWedz Team</strong></p>
        </div>
    `;
};
// ------------------ CREATE INBOX ENTRY ------------------
exports.createInboxEntry = async (vendorId, requestId) => {
  try {
    await VendorInbox.create({ vendorId, requestId });
  } catch (err) {
    console.error("Failed to create inbox entry:", err);
  }
};
