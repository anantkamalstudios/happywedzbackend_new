
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const { Admin, Vendor, User, Blog, RealWedding } = require("../models");
// const mailService = require("../services/mailService");

// const { generateOTP, verifyOTP } = require("../services/otpService");
// const { OAuth2Client } = require("google-auth-library");

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// exports.registerAdmin = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     // Check if admin already exists
//     if (await Admin.findOne({ where: { email } })) {
//       return res.status(400).json({ message: "Admin already exists" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create admin
//     const admin = await Admin.create({ name, email, password: hashedPassword });

//     // Send welcome email
//     await mailService.sendMail(
//       email,
//       "Admin Registered",
//       mailService.templates.adminRegistration(name)
//     );

//     res.status(201).json({ message: "Admin registered", admin });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // ---------- LOGIN ADMIN ----------
// exports.loginAdmin = async (req, res) => {
//   try {
//     const email = req.body.email?.trim();
//     const password = req.body.password?.trim();

//     if (!email || !password) return res.status(400).json({ message: "Email and password required" });

//     const admin = await Admin.findOne({ where: { email } });
//     if (!admin) return res.status(404).json({ message: "Admin not found" });

//     const valid = await bcrypt.compare(password, admin.password);
//     if (!valid) return res.status(400).json({ message: "Invalid password" });

//     const token = jwt.sign({ id: admin.id, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "1d" });

//     res.status(200).json({
//       message: "Login successful",
//       token,
//       admin: {
//         id: admin.id,
//         name: admin.name,
//         email: admin.email
//       }
//     });
//   } catch (err) {
//     console.error("Login error:", err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // ---------- LOGIN ADMIN WITH OTP ----------
// exports.loginAdminWithOTP = async (req, res) => {
//   try {
//     const { email, otp } = req.body;
//     const admin = await Admin.findOne({ where: { email } });
//     if (!admin) return res.status(404).json({ message: "Admin not found" });

//     if (!otp) {
//       const newOtp = await generateOTP(admin.id, email);
//       await mailService.sendMail(email, "OTP Code", mailService.templates.otpMail(admin.name, newOtp));
//       return res.json({ message: "OTP sent" });
//     }

//     const verified = await verifyOTP(admin.id, otp);
//     if (!verified) return res.status(400).json({ message: "Invalid or expired OTP" });

//     const token = jwt.sign({ id: admin.id, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "1d" });
//     res.json({ message: "OTP login successful", token, admin });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // ---------- GOOGLE AUTH ADMIN ----------
// exports.googleAuthAdmin = async (req, res) => {
//   try {
//     const { tokenId } = req.body;
//     const ticket = await client.verifyIdToken({ idToken: tokenId, audience: process.env.GOOGLE_CLIENT_ID });
//     const payload = ticket.getPayload();

//     let admin = await Admin.findOne({ where: { email: payload.email } });
//     if (!admin) admin = await Admin.create({ name: payload.name, email: payload.email, googleId: payload.sub });

//     const token = jwt.sign({ id: admin.id, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "1d" });
//     res.json({ message: "Google login successful", token, admin });
//   } catch (err) {
//     res.status(500).json({ message: "Google auth failed", error: err.message });
//   }
// };

// // ------------------------
// // ADMIN CRUD
// // ------------------------
// exports.getAllAdmins = async (_req, res) => {
//   try {
//     const admins = await Admin.findAll();
//     res.json(admins);
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// exports.getAdminById = async (req, res) => {
//   try {
//     const admin = await Admin.findByPk(req.params.id);
//     if (!admin) return res.status(404).json({ message: "Admin not found" });
//     res.json(admin);
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// exports.updateAdmin = async (req, res) => {
//   try {
//     const admin = await Admin.findByPk(req.params.id);
//     if (!admin) return res.status(404).json({ message: "Admin not found" });

//     await admin.update(req.body);
//     res.json({ message: "Admin updated", admin });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// exports.softDeleteAdmin = async (req, res) => {
//   try {
//     const admin = await Admin.findByPk(req.params.id);
//     if (!admin) return res.status(404).json({ message: "Admin not found" });

//     await admin.update({ status: "banned" });
//     res.json({ message: "Admin soft deleted", admin });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // ------------------------
// // VENDOR REQUEST APPROVAL
// // ------------------------
// exports.getAllVendorRequests = async (_req, res) => {
//   try {
//     const vendors = await Vendor.findAll({ where: { status: "pending" } });
//     res.json(vendors);
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// exports.updateVendorStatus = async (req, res) => {
//   try {
//     const { vendorId } = req.params;
//     const { status } = req.body;

//     if (!status) return res.status(400).json({ message: "Status required" });

//     const vendor = await Vendor.findByPk(vendorId);
//     if (!vendor) return res.status(404).json({ message: "Vendor not found" });

//     await vendor.update({ status });

//     if (vendor.email && ["approved", "rejected"].includes(status)) {
//       const template = status === "approved" ? mailService.templates.vendorApproved : mailService.templates.vendorRejected;
//       await mailService.sendMail(vendor.email, `Vendor ${status}`, template(vendor.name));
//     }

//     res.json({ message: "Vendor status updated", vendor });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // ------------------------
// // USER APPROVAL
// // ------------------------
// exports.updateUserStatus = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const { status } = req.body;

//     if (!status) return res.status(400).json({ message: "Status required" });

//     const user = await User.findByPk(userId);
//     if (!user) return res.status(404).json({ message: "User not found" });

//     await user.update({ status });

//     if (user.email && ["approved", "rejected"].includes(status)) {
//       const template = status === "approved" ? mailService.templates.userApproved : mailService.templates.userRejected;
//       await mailService.sendMail(user.email, `User ${status}`, template(user.name));
//     }

//     res.json({ message: "User status updated", user });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // ------------------------
// // BLOG & REALWEDDING MANAGEMENT
// // ------------------------
// exports.getAllBlogs = async (_req, res) => {
//   try {
//     const blogs = await Blog.findAll();
//     res.json(blogs);
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// exports.updateBlogStatus = async (req, res) => {
//   try {
//     const { blogId } = req.params;
//     const { status } = req.body;

//     if (!status) return res.status(400).json({ message: "Status required" });

//     const blog = await Blog.findByPk(blogId);
//     if (!blog) return res.status(404).json({ message: "Blog not found" });

//     await blog.update({ status });
//     res.json({ message: "Blog status updated", blog });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };


// exports.getAllRealWeddings = async (_req, res) => {
//   try {
//     const weddings = await RealWedding.findAll({ include: [{ model: User, attributes: ["name", "email"] }] });
//     res.json(weddings);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // Update wedding status (approve/reject/publish)
// exports.updateRealWeddingStatus = async (req, res) => {
//   try {
//     const { weddingId } = req.params;
//     const { status } = req.body;

//     if (!status) return res.status(400).json({ message: "Status required" });

//     const wedding = await RealWedding.findByPk(weddingId);
//     if (!wedding) return res.status(404).json({ message: "Wedding not found" });

//     wedding.status = status;
//     await wedding.save();

//     const user = await User.findByPk(wedding.userId);

//     // Notification
//     await Notification.create({
//       userId: user.id,
//       type: `wedding-${status.toLowerCase()}`,
//       message: `Your wedding "${wedding.title}" is ${status}`
//     });

//     // Email
//     let template = "";
//     if (status === "approved") template = mailService.templates.weddingApproved(wedding.title);
//     else if (status === "rejected") template = mailService.templates.weddingRejected(wedding.title);
//     else if (status === "published") template = mailService.templates.weddingPublished(wedding.title);

//     await mailService.sendMail(user.email, `Wedding ${status}`, template);

//     res.json({ message: `Wedding ${status}`, wedding });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Admin } = require("../models");
const mailService = require("../services/mailService");

// ---------- REGISTER ADMIN (No CAPTCHA) ----------
exports.registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ where: { email } });
    if (existingAdmin) return res.status(400).json({ message: "Admin already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create admin
    const admin = await Admin.create({ name, email, password: hashedPassword });

    // Send welcome email (optional)
    await mailService.sendMail(
      email,
      "Admin Registered",
      mailService.templates.adminRegistration(name)
    );

    res.status(201).json({ message: "Admin registered successfully", admin });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ---------- LOGIN ADMIN (JWT Token) ----------
exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) return res.status(400).json({ message: "Email and password required" });

    const admin = await Admin.findOne({ where: { email } });
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) return res.status(400).json({ message: "Invalid password" });

    // Generate JWT token
    const token = jwt.sign(
      { id: admin.id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      admin: { id: admin.id, name: admin.name, email: admin.email }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
