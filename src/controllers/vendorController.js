
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mailService = require("../services/mailService");
const { verifyCaptcha } = require("../services/captchaService");
const { generateOTP, verifyOTP } = require("../services/otpService");
const { OAuth2Client } = require("google-auth-library");
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const { Vendor ,VendorType} = require("../models");

// exports.registerVendor = async (req, res) => {
//   try {
//     const {
//       id,
//       businessName,
//       city,
//       phone,
//       email,
//       password,
//       vendor_type_id,
//       firstName,
//       lastName,
//       profileImage,
//       years_in_business,
//       state,
//       zip,
//       website,
//       facebook_link,
//       instagram_link,
//     } = req.body;

//     let vendor;

//     if (id) {
//       // ---- UPDATE PROFILE ----
//       vendor = await Vendor.findByPk(id);
//       if (!vendor) return res.status(404).json({ message: "Vendor not found" });

//       await vendor.update({
//         firstName,
//         lastName,
//         profileImage,
//         years_in_business,
//         state,
//         zip,
//         website,
//         facebook_link,
//         instagram_link,
//         profile_completed: true,
//       });

//     } else {
//       // ---- NEW REGISTRATION ----
//       if (!businessName || !city || !phone || !email || !password || !vendor_type_id)
//         return res.status(400).json({ message: "Required fields missing" });

//       const exists = await Vendor.findOne({ where: { email } });
//       if (exists) return res.status(400).json({ message: "Vendor already exists" });

//       const hashedPassword = await bcrypt.hash(password, 10);

//       vendor = await Vendor.create({
//         businessName,
//         city,
//         phone,
//         email,
//         password,
//         vendor_type_id,
//         firstName: firstName || null,
//         lastName: lastName || null,
//         profileImage: profileImage || null,
//         years_in_business: years_in_business || null,
//         state: state || null,
//         zip: zip || null,
//         website: website || null,
//         facebook_link: facebook_link || null,
//         instagram_link: instagram_link || null,
//       });
//     }

//     // ---- JWT TOKEN ----
//     const token = jwt.sign({ id: vendor.id, role: 'vendor' }, process.env.JWT_SECRET, { expiresIn: '1d' });

//     const { password: _, ...vendorData } = vendor.get();

//     res.status(id ? 200 : 201).json({
//       message: id ? "Profile updated successfully" : "Vendor registered successfully",
//       token,
//       vendor: vendorData,
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };
exports.registerVendor = async (req, res) => {
  try {
    const {
      id,
      businessName,
      city,
      phone,
      email,
      password,
      vendor_type_id,
      firstName,
      lastName,
      profileImage,
      years_in_business,
      state,
      zip,
      website,
      facebook_link,
      instagram_link,
    //   captchaToken,
    } = req.body;

    //   if (!id) { // only check captcha on new registration
    //   if (!captchaToken) return res.status(400).json({ message: "Captcha token missing" });

    //   const captchaValid = await verifyCaptcha(captchaToken);
    //   if (!captchaValid && captchaToken !== "test-captcha-token") {
    //     return res.status(400).json({ message: "Captcha verification failed" });
    //   }
    // }

    let vendor;

    if (id) {
      // ---- UPDATE PROFILE ----
      vendor = await Vendor.findByPk(id);
      if (!vendor) return res.status(404).json({ message: "Vendor not found" });

      await vendor.update({
        firstName,
        lastName,
        profileImage,
        years_in_business,
        state,
        zip,
        website,
        facebook_link,
        instagram_link,
        profile_completed: true,
      });

      // ---- Update Email ----
      await mailService.sendMail(
        vendor.email,
        "Vendor Profile Updated",
        `<p>Hello ${vendor.firstName || ""}, your vendor profile has been updated successfully.</p>`
      );

    } else {
      // ---- NEW REGISTRATION ----
      if (!businessName || !city || !phone || !email || !password || !vendor_type_id)
        return res.status(400).json({ message: "Required fields missing" });

      const exists = await Vendor.findOne({ where: { email } });
      if (exists) return res.status(400).json({ message: "Vendor already exists" });

      // const hashedPassword = await bcrypt.hash(password, 10);

      vendor = await Vendor.create({
        businessName,
        city,
        phone,
        email,
        password,
        vendor_type_id,
        firstName: firstName || null,
        lastName: lastName || null,
        profileImage: profileImage || null,
        years_in_business: years_in_business || null,
        state: state || null,
        zip: zip || null,
        website: website || null,
        facebook_link: facebook_link || null,
        instagram_link: instagram_link || null,
      });

      // ---- Inline Email Template ----
      const subject = "ðŸŽ‰ Welcome to HappWedz - Vendor Registration Successful";
      const body = `
        <h2>Welcome ${firstName || "Vendor"}!</h2>
        <p>Thank you for registering your business <strong>${businessName}</strong> on HappWedz.</p>
        <p>Here are your login credentials:</p>
        <ul>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Password:</strong> ${password}</li>
        </ul>
        <p>You can now log in to your vendor dashboard and complete your profile.</p>
        <br/>
        <p>Best regards,<br/>The HappWedz Team</p>
      `;

      // ---- Send registration email ----
      await mailService.sendMail(email, subject, body);
    }

    // ---- JWT TOKEN ----
    const token = jwt.sign(
      { id: vendor.id, role: "vendor" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const { password: _, ...vendorData } = vendor.get();

    res.status(id ? 200 : 201).json({
      message: id ? "Profile updated successfully" : "Vendor registered successfully",
      token,
      vendor: vendorData,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
// ---------------- Login Vendor ----------------
exports.loginVendor = async (req, res) => {
  try {
    const { email, password } = req.body;
    const vendor = await Vendor.findOne({ where: { email } });
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    const valid = await bcrypt.compare(password, vendor.password);
    if (!valid) return res.status(400).json({ message: "Invalid credentials" });

    if (vendor.status !== "approved")
      return res
        .status(403)
        .json({ message: `Vendor not approved. Status: ${vendor.status}` });

    const token = jwt.sign(
      { id: vendor.id, role: "vendor" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.json({ message: "Login successful", token, vendor });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ---------------- OTP Login ----------------
exports.loginVendorOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const vendor = await Vendor.findOne({ where: { email } });
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    if (vendor.status !== "approved")
      return res
        .status(403)
        .json({ message: `Vendor not approved. Status: ${vendor.status}` });

    if (!otp) {
      const newOtp = await generateOTP(vendor.id, email);
      return res.json({ message: "OTP sent", otp: newOtp });
    }

    const verified = await verifyOTP(vendor.id, otp);
    if (!verified)
      return res.status(400).json({ message: "Invalid or expired OTP" });

    const token = jwt.sign(
      { id: vendor.id, role: "vendor" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.json({ message: "OTP login successful", token, vendor });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ---------------- Google Auth ----------------
exports.googleAuthVendor = async (req, res) => {
  try {
    const { tokenId } = req.body;
    const ticket = await client.verifyIdToken({
      idToken: tokenId,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();

    let vendor = await Vendor.findOne({ where: { email: payload.email } });
    if (!vendor) {
      vendor = await Vendor.create({
        firstName: payload.given_name,
        lastName: payload.family_name,
        email: payload.email,
        googleId: payload.sub,
        status: "approved",
      });
    }

    const token = jwt.sign(
      { id: vendor.id, role: "vendor" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.json({ message: "Google login successful", token, vendor });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Google auth failed", error: err.message });
  }
};


exports.getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.findAll({
      include: [
        {
          model: VendorType,
          as: "vendorType",
          attributes: ["id", "name"] // Only show id and name
        }
      ]
    });
    res.json(vendors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getVendorById = async (req, res) => {
  try {
    const { id } = req.params;
    const vendor = await Vendor.findByPk(id, {
      include: [
        {
          model: VendorType,
          as: "vendorType",
          attributes: ["id", "name"]
        }
      ]
    });
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });
    res.json(vendor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.updateVendor = async (req, res) => {
  try {
    const { id } = req.params;
    await Vendor.update(req.body, { where: { id } });
    res.json({ message: "Vendor updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.softDeleteVendor = async (req, res) => {
  try {
    const { id } = req.params;
    await Vendor.update({ status: "rejected" }, { where: { id } });
    res.json({ message: "Vendor soft deleted (rejected)" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ---------------- Admin Approve / Reject ----------------
exports.approveVendor = async (req, res) => {
  try {
    const { id } = req.params;
    const vendor = await Vendor.findByPk(id);
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    await vendor.update({ status: "approved" });
    await mailService.sendMail(
      vendor.email,
      "Vendor Approved",
      `Hello ${vendor.firstName}, your vendor account "${vendor.businessName}" is approved.`
    );

    res.json({ message: "Vendor approved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.rejectVendor = async (req, res) => {
  try {
    const { id } = req.params;
    const vendor = await Vendor.findByPk(id);
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    await vendor.update({ status: "rejected" });
    await mailService.sendMail(
      vendor.email,
      "Vendor Rejected",
      `Hello ${vendor.firstName}, your vendor account "${vendor.businessName}" is rejected.`
    );

    res.json({ message: "Vendor rejected successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const vendor = await Vendor.findOne({ where: { email } });
    if (!vendor) {
      return res.status(404).json({ message: "Vendor with that email does not exist." });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit
    const otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Save OTP to DB
    await vendor.update({
      passwordResetToken: otp,
      passwordResetExpires: otpExpires,
    });

    // Send OTP via email
    const message = `Your OTP for password reset is: ${otp}. It is valid for 10 minutes.`;

    await mailService.sendMail(
      vendor.email,
      "Your OTP for Password Reset",
      message
    );

    res.status(200).json({ status: "success", message: "OTP sent to email!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "There was an error sending the email. Try again later." });
  }
};


// ---------------- Reset Password ----------------
exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const vendor = await Vendor.findOne({
      where: {
        email,
        passwordResetToken: otp,
        passwordResetExpires: { [require("sequelize").Op.gt]: Date.now() },
      },
    });

    if (!vendor) {
      return res.status(400).json({ message: "OTP is invalid or has expired" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await vendor.update({
      password: hashedPassword,
      passwordResetToken: null,
      passwordResetExpires: null,
    });

    const token = jwt.sign(
      { id: vendor.id, role: "vendor" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      status: "success",
      token,
      message: "Password has been reset successfully.",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
exports.incrementProfileView = async (req, res) => {
  try {
    const { vendorId } = req.params;
    const vendor = await Vendor.findByPk(vendorId);

    if (!vendor) {
      return res
        .status(404)
        .json({ success: false, message: "Vendor not found" });
    }

    vendor.profileViews += 1;
    await vendor.save();

    res.status(200).json({
      success: true,
      message: "Profile view count incremented",
      profileViews: vendor.profileViews,
    });
  } catch (error) {
    console.error("Error incrementing profile view:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// ✅ Get current profile views count
exports.getProfileViews = async (req, res) => {
  try {
    const { vendorId } = req.params;
    const vendor = await Vendor.findByPk(vendorId, {
      attributes: ["id", "businessName", "profileViews"],
    });

    if (!vendor) {
      return res
        .status(404)
        .json({ success: false, message: "Vendor not found" });
    }

    res.status(200).json({
      success: true,
      vendor,
    });
  } catch (error) {
    console.error("Error fetching profile views:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
