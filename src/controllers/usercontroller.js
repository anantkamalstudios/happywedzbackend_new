
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const { User } = require("../models");
// const mailService = require("../services/mailService");
// const { verifyCaptcha } = require("../services/captchaService");
// const { generateOTP, verifyOTP } = require("../services/otpService");
// const { OAuth2Client } = require("google-auth-library");

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// // ---------- REGISTER ----------
// // exports.register = async (req, res) => {
// //     try {
// //         const { name, email, password, role, captchaToken, phone, country, city, weddingVenue, weddingDate } = req.body;

// //         const captchaValid = await verifyCaptcha(captchaToken);
// //         if (!captchaValid) return res.status(400).json({ message: "Captcha verification failed" });

// //         const exist = await User.findOne({ where: { email } });
// //         if (exist) return res.status(400).json({ message: "User already exists" });

// //         const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

// //         const user = await User.create({
// //             name,
// //             email,
// //             password: hashedPassword,
// //             role: role || "user",
// //             phone,
// //             country,
// //             city,
// //             weddingVenue,
// //             weddingDate,
// //         });

// //         await mailService.sendMail(
// //             email,
// //             "Registration Successful",
// //             `Welcome ${name}, your registration was successful.`
// //         );

// //         res.json({ message: "Registration successful", user });
// //     } catch (err) {
// //         console.error(err);
// //         res.status(500).json({ message: "Server error" });
// //     }
// // };

// // ---------- LOGIN (NORMAL) ----------
// exports.login = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         const user = await User.findOne({ where: { email } });
//         if (!user) return res.status(404).json({ message: "User not found" });

//         const valid = await bcrypt.compare(password, user.password);
//         if (!valid) return res.status(400).json({ message: "Invalid credentials" });


// req.session.userId = user.id;
//   req.session.role = "user";
//   req.session.loggedIn = true;

//   res.json({ message: "User logged in", sessionId: req.session.id });


// // Protected route
// const dashboard = (req, res) => {
//   if (!req.session.loggedIn || req.session.role !== "user")
//     return res.status(403).json({ message: "Forbidden" });

//   res.json({ message: `Welcome User ID: ${req.session.userId}` });
// };
//         // ✅ include id in JWT
//         const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

//         res.json({ message: "Login successful", token, user });
//     } catch (err) {
//         res.status(500).json({ message: "Server error" });
//     }
// };
// // ---------- REGISTER ----------
// // exports.register = async (req, res) => {
// //   try {
// //     const {
// //       name,
// //       email,
// //       password,
// //       role,
// //       captchaToken,
// //       phone,
// //       country,
// //       city,
// //       weddingVenue,
// //       weddingDate,
// //     } = req.body;

// //     // Captcha validation
// //     const captchaValid = await verifyCaptcha(captchaToken);
// //     if (!captchaValid)
// //       return res.status(400).json({ message: "Captcha verification failed" });

// //     // Check duplicate email
// //     const exist = await User.findOne({ where: { email } });
// //     if (exist) return res.status(400).json({ message: "User already exists" });

// //     // Hash password if provided
// //     const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

// //     // Create user
// //     const user = await User.create({
// //       name,
// //       email,
// //       password: hashedPassword,
// //       role: role || "user",
// //       phone,
// //       country,
// //       city,
// //       weddingVenue,
// //       weddingDate,
// //     });

// //     // Send mail with credentials
// //     try {
// //       await mailService.sendMail(
// //         email,
// //         "Registration Successful",
// //         `
// //         <h2>Welcome to HappyWedz, ${name} 🎉</h2>
// //         <p>Your registration was successful. Here are your login details:</p>
// //         <ul>
// //           <li><strong>Email:</strong> ${email}</li>
// //           <li><strong>Password:</strong> ${password || "Set via Google/OTP"}</li>
// //         </ul>
// //         <p>You can now log in and start using our services.</p>
// //         `
// //       );
// //     } catch (mailErr) {
// //       console.error("❌ Mail sending failed:", mailErr.message);
// //       // don’t block registration even if mail fails
// //     }

// //     return res.json({
// //       message: "Registration successful",
// //       user,
// //     });
// //   } catch (err) {
// //     console.error("❌ Register error:", err);
// //     return res.status(500).json({ message: "Server error" });
// //   }
// // };

// exports.register = async (req, res) => {
//   try {
//     console.log("📩 Register API hit, body:", req.body);

//     const {
//       name, email, password, role, captchaToken,
//       phone, country, city, weddingVenue, weddingDate,
//     } = req.body;

//     // Captcha validation
//     console.log("✅ Checking captcha...");
//     const captchaValid = await verifyCaptcha(captchaToken);
//     if (!captchaValid) {
//       console.log("❌ Captcha invalid");
//       return res.status(400).json({ success: false, message: "Captcha verification failed" });
//     }

//     // Duplicate email check
//     console.log("✅ Checking existing user...");
//     const exist = await User.findOne({ where: { email } });
//     if (exist) {
//       console.log("❌ User already exists");
//       return res.status(400).json({ success: false, message: "User already exists" });
//     }

//     // Password hash
//     console.log("✅ Hashing password...");
//     const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

//     // User create
//     console.log("✅ Creating user...");
//     const user = await User.create({
//       name, email, password: hashedPassword, role: role || "user",
//       phone, country, city, weddingVenue, weddingDate,
//     });

//     console.log("✅ User created:", user.id);

//     // Mail send
//     try {
//       console.log("📧 Sending mail...");
//       await mailService.sendMail(
//         email,
//         "Registration Successful",
//         `<h2>Welcome to HappyWedz, ${name} 🎉</h2>
//          <p>Your registration was successful.</p>`
//       );
//       console.log("✅ Mail sent!");
//     } catch (mailErr) {
//       console.error("❌ Mail sending failed:", mailErr.message);
//     }

//     return res.status(201).json({
//       success: true,
//       message: "Registration successful",
//       user,
//     });
//   } catch (err) {
//     console.error("❌ Register error:", err);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// // ---------- LOGIN WITH OTP ----------
// exports.loginWithOTP = async (req, res) => {
//     try {
//         const { email, otp } = req.body;
//         const user = await User.findOne({ where: { email } });
//         if (!user) return res.status(404).json({ message: "User not found" });

//         if (!otp) {
//             const newOtp = await generateOTP(user.id, email);
//             return res.json({ message: "OTP sent to your email", otp: newOtp }); // ⚠️ remove otp in production
//         } else {
//             const verified = await verifyOTP(user.id, otp);
//             if (!verified) return res.status(400).json({ message: "Invalid or expired OTP" });

//             const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
//             return res.json({ message: "OTP login successful", token, user });
//         }
//     } catch (err) {
//         res.status(500).json({ message: "Server error" });
//     }
// };

// // ---------- GOOGLE LOGIN ----------
// exports.googleAuth = async (req, res) => {
//     try {
//         const { tokenId } = req.body;
//         const ticket = await client.verifyIdToken({
//             idToken: tokenId,
//             audience: process.env.GOOGLE_CLIENT_ID
//         });

//         const payload = ticket.getPayload();
//         const { email, name, sub } = payload;

//         let user = await User.findOne({ where: { email } });
//         if (!user) {
//             user = await User.create({
//                 name,
//                 email,
//                 googleId: sub,
//                 role: "user"
//             });
//         }

//         const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
//         res.json({ message: "Google login successful", token, user });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Google auth error" });
//     }
// };

// // ---------- CRUD OPERATIONS ----------
// exports.getAllUsers = async (req, res) => {
//     const users = await User.findAll();
//     res.json(users);
// };

// exports.getUserById = async (req, res) => {
//     const { id } = req.params;
//     const user = await User.findByPk(id);
//     if (!user) return res.status(404).json({ message: "User not found" });
//     res.json(user);
// };

// exports.updateUser = async (req, res) => {
//     const { id } = req.params;
//     await User.update(req.body, { where: { id } });
//     res.json({ message: "User updated successfully" });
// };

// exports.softDeleteUser = async (req, res) => {
//     const { id } = req.params;
//     await User.update({ status: "deleted" }, { where: { id } }); // make sure status column exists
//     res.json({ message: "User soft deleted" });
// };



// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const { User } = require("../models");
// const mailService = require("../services/mailService");
// const { verifyCaptcha } = require("../services/captchaService");
// const { generateOTP, verifyOTP } = require("../services/otpService");
// const { OAuth2Client } = require("google-auth-library");

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// // ---------- REGISTER ----------
// exports.register = async (req, res) => {
//   try {
//     const {
//       name, email, password, role,
//       captchaToken, phone, country, city,
//       weddingVenue, weddingDate
//     } = req.body;

//     const captchaValid = await verifyCaptcha(captchaToken);
//     if (!captchaValid) return res.status(400).json({ message: "Captcha verification failed" });

//     const exist = await User.findOne({ where: { email } });
//     if (exist) return res.status(400).json({ message: "User already exists" });

//     const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

//     const user = await User.create({
//       name, email, password: hashedPassword,
//       role: role || "user", phone, country, city,
//       weddingVenue, weddingDate
//     });

//     await mailService.sendMail(
//       email,
//       "Registration Successful",
//       `Welcome ${name}, your registration was successful.`
//     );

//     res.json({ message: "Registration successful", user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------- LOGIN (EMAIL/PASSWORD) ----------
// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ where: { email } });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const valid = await bcrypt.compare(password, user.password);
//     if (!valid) return res.status(400).json({ message: "Invalid credentials" });

//     // Session
//     req.session.userId = user.id;
//     req.session.role = user.role;
//     req.session.loggedIn = true;

//     // JWT Token
//     const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

//     res.json({
//       message: "Login successful",
//       sessionId: req.session.id,
//       token,
//       role: user.role,
//       user
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------- LOGIN WITH OTP ----------
// exports.loginWithOTP = async (req, res) => {
//   try {
//     const { email, otp } = req.body;
//     const user = await User.findOne({ where: { email } });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     if (!otp) {
//       const newOtp = await generateOTP(user.id, email);
//       return res.json({ message: "OTP sent to your email", otp: newOtp });
//     } else {
//       const verified = await verifyOTP(user.id, otp);
//       if (!verified) return res.status(400).json({ message: "Invalid or expired OTP" });

//       req.session.userId = user.id;
//       req.session.role = user.role;
//       req.session.loggedIn = true;

//       const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
//       return res.json({ message: "OTP login successful", token, sessionId: req.session.id, role: user.role, user });
//     }
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------- GOOGLE LOGIN ----------
// exports.googleAuth = async (req, res) => {
//   try {
//     const { tokenId } = req.body;
//     const ticket = await client.verifyIdToken({
//       idToken: tokenId,
//       audience: process.env.GOOGLE_CLIENT_ID
//     });

//     const payload = ticket.getPayload();
//     const { email, name, sub } = payload;

//     let user = await User.findOne({ where: { email } });
//     if (!user) {
//       user = await User.create({ name, email, googleId: sub, role: "user" });
//     }

//     req.session.userId = user.id;
//     req.session.role = user.role;
//     req.session.loggedIn = true;

//     const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

//     res.json({ message: "Google login successful", token, sessionId: req.session.id, role: user.role, user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Google auth error" });
//   }
// };

// // ---------- DASHBOARD (Protected) ----------
// exports.dashboard = (req, res) => {
//   if (!req.session.loggedIn || req.session.role !== "user") {
//     return res.status(403).json({ message: "Forbidden" });
//   }
//   res.json({ message: `Welcome User ID: ${req.session.userId}` });
// };

// // ---------- CRUD OPERATIONS ----------
// exports.getAllUsers = async (req, res) => {
//   const users = await User.findAll();
//   res.json(users);
// };

// exports.getUserById = async (req, res) => {
//   const { id } = req.params;
//   const user = await User.findByPk(id);
//   if (!user) return res.status(404).json({ message: "User not found" });
//   res.json(user);
// };

// exports.updateUser = async (req, res) => {
//   const { id } = req.params;
//   await User.update(req.body, { where: { id } });
//   res.json({ message: "User updated successfully" });
// };

// exports.softDeleteUser = async (req, res) => {
//   const { id } = req.params;
//   await User.update({ status: "deleted" }, { where: { id } });
//   res.json({ message: "User soft deleted" });
// };


// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const { User } = require("../models");
// const mailService = require("../services/mailService");
// const { generateOTP, verifyOTP } = require("../services/otpService");
// const { OAuth2Client } = require("google-auth-library");

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// // ---------- REGISTER ----------
// exports.register = async (req, res) => {
//   try {
//     const { name, email, password, role, phone, country, city, weddingVenue, weddingDate } = req.body;

//     const exist = await User.findOne({ where: { email } });
//     if (exist) return res.status(400).json({ message: "User already exists" });

//     const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

//     const profileImage = req.files?.profileImage ? `/uploads/user/${req.files.profileImage[0].filename}` : null;
//     const coverImage = req.files?.coverImage ? `/uploads/user/${req.files.coverImage[0].filename}` : null;

//     const user = await User.create({
//       name, email, password: hashedPassword, role: role || "user",
//       phone, country, city, weddingVenue, weddingDate,
//       profileImage, coverImage
//     });

//     await mailService.sendMail(
//       email,
//       "Registration Successful",
//       mailService.registrationTemplate(name)
//     );

//     res.status(201).json({ message: "Registration successful", user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------- LOGIN EMAIL/PASSWORD ----------
// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ where: { email } });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const valid = await bcrypt.compare(password, user.password);
//     if (!valid) return res.status(400).json({ message: "Invalid credentials" });

//     req.session.userId = user.id;
//     req.session.role = user.role;
//     req.session.loggedIn = true;

//     const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

//     res.json({ message: "Login successful", token, sessionId: req.session.id, user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------- LOGIN WITH OTP ----------
// exports.loginWithOTP = async (req, res) => {
//   try {
//     const { email, otp } = req.body;
//     const user = await User.findOne({ where: { email } });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     if (!otp) {
//       const newOtp = await generateOTP(user.id, email);
//       return res.json({ message: "OTP sent to your email", otp: newOtp });
//     } else {
//       const verified = await verifyOTP(user.id, otp);
//       if (!verified) return res.status(400).json({ message: "Invalid or expired OTP" });

//       req.session.userId = user.id;
//       req.session.role = user.role;
//       req.session.loggedIn = true;

//       const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
//       return res.json({ message: "OTP login successful", token, sessionId: req.session.id, user });
//     }
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // ---------- GOOGLE LOGIN ----------
// exports.googleAuth = async (req, res) => {
//   try {
//     const { tokenId } = req.body;
//     const ticket = await client.verifyIdToken({ idToken: tokenId, audience: process.env.GOOGLE_CLIENT_ID });

//     const payload = ticket.getPayload();
//     const { email, name, sub } = payload;

//     let user = await User.findOne({ where: { email } });
//     if (!user) {
//       user = await User.create({ name, email, googleId: sub, role: "user" });
//     }

//     req.session.userId = user.id;
//     req.session.role = user.role;
//     req.session.loggedIn = true;

//     const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

//     res.json({ message: "Google login successful", token, sessionId: req.session.id, user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Google auth error" });
//   }
// };

// // ---------- DASHBOARD ----------
// exports.dashboard = (req, res) => {
//   if (!req.session.loggedIn) return res.status(403).json({ message: "Forbidden" });
//   res.json({ message: `Welcome User ID: ${req.session.userId}`, userId: req.session.userId, role: req.session.role });
// };

// // ---------- CRUD OPERATIONS ----------
// exports.getAllUsers = async (req, res) => {
//   const users = await User.findAll();
//   res.json(users);
// };

// exports.getUserById = async (req, res) => {
//   const { id } = req.params;
//   const user = await User.findByPk(id);
//   if (!user) return res.status(404).json({ message: "User not found" });
//   res.json(user);
// };

// exports.updateUser = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const profileImage = req.files?.profileImage ? `/uploads/user/${req.files.profileImage[0].filename}` : undefined;
//     const coverImage = req.files?.coverImage ? `/uploads/user/${req.files.coverImage[0].filename}` : undefined;

//     const payload = { ...req.body };
//     if (profileImage) payload.profileImage = profileImage;
//     if (coverImage) payload.coverImage = coverImage;

//     await User.update(payload, { where: { id } });
//     const updatedUser = await User.findByPk(id);

//     res.json({ message: "User updated successfully", user: updatedUser });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// exports.softDeleteUser = async (req, res) => {
//   const { id } = req.params;
//   await User.update({ status: "deleted" }, { where: { id } });
//   res.json({ message: "User soft deleted" });
// };

// src/controllers/userController.js
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const { User } = require("../models");
// const mailService = require("../services/mailService");
// const { verifyCaptcha } = require("../services/captchaService") || {};
// const { generateOTP, verifyOTP } = require("../services/otpService");
// const { OAuth2Client } = require("google-auth-library");

// const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// // ---------- REGISTER ----------
// // exports.register = async (req, res) => {
// //   try {
// //     console.log("📩 Register API hit - body:", req.body && { ...req.body, password: req.body?.password ? "[REDACTED]" : undefined });

// //     const {
// //       name,
// //       email,
// //       password,
// //       role,
// //       captchaToken,
// //       phone,
// //       country,
// //       city,
// //       weddingVenue,
// //       weddingDate,
// //     } = req.body;

// //     // Optional captcha: only call if verifyCaptcha exists and is a function
// //     let captchaValid = true;
// //     try {
// //       if (typeof verifyCaptcha === "function") {
// //         captchaValid = await verifyCaptcha(captchaToken);
// //       }
// //     } catch (cErr) {
// //       console.warn("⚠️ verifyCaptcha check failed:", cErr.message);
// //       captchaValid = false;
// //     }

// //     if (!captchaValid) {
// //       return res.status(400).json({ success: false, message: "Captcha verification failed" });
// //     }

// //     // Duplicate email check
// //     const exist = await User.findOne({ where: { email } });
// //     if (exist) return res.status(400).json({ success: false, message: "User already exists" });

// //     // Hash password if provided
// //     const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

// //     // safe file handling - if you're using multer or similar
// //     const profileImage = req.files?.profileImage?.[0]?.filename ? `/uploads/user/${req.files.profileImage[0].filename}` : null;
// //     const coverImage = req.files?.coverImage?.[0]?.filename ? `/uploads/user/${req.files.coverImage[0].filename}` : null;

// //     // Create user
// //     const user = await User.create({
// //       name,
// //       email,
// //       password: hashedPassword,
// //       role: role || "user",
// //       phone,
// //       country,
// //       city,
// //       weddingVenue,
// //       weddingDate,
// //       profileImage,
// //       coverImage,
// //     });

// //     // Send mail (safe) - mailService.sendMail should return true/false
// //     let mailSent = false;
// //     try {
// //       mailSent = await mailService.sendMail(
// //         email,
// //         "Registration Successful - HappyWedz",
// //         `
// //           <h2>Welcome to HappyWedz, ${name} 🎉</h2>
// //           <p>Your registration was successful. Here are your login details:</p>
// //           <ul>
// //             <li><strong>Email:</strong> ${email}</li>
// //             <li><strong>Password:</strong> ${password ? "[the password you provided]" : "Set via Google/OTP"}</li>
// //           </ul>
// //           <p>You can now log in and start using our services.</p>
// //         `
// //       );
// //       if (!mailSent) console.warn("⚠️ mailService returned false - mail not sent");
// //     } catch (mailErr) {
// //       // mailService should not throw if implemented per earlier suggestion,
// //       // but guard here in case: don't break registration
// //       console.error("❌ mailService error:", mailErr);
// //       mailSent = false;
// //     }

// //     return res.status(201).json({
// //       success: true,
// //       message: "Registration successful",
// //       mailSent,
// //       user,
// //     });
// //   } catch (err) {
// //     console.error("❌ Register error:", err);
// //     // For development only: include err.message. Remove in production.
// //     return res.status(500).json({
// //       success: false,
// //       message: "Server error",
// //       error: err.message,
// //     });
// //   }
// // };
// exports.register = async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       password,
//       role,
//       captchaToken,
//       phone,
//       country,
//       city,
//       weddingVenue,
//       weddingDate,
//     } = req.body;

//     console.log("📥 Register request received:", req.body);

//     // ✅ Captcha validation
//     const captchaValid = await verifyCaptcha(captchaToken);
//     if (!captchaValid) {
//       console.log("❌ Captcha failed");
//       return res.status(400).json({ message: "Captcha verification failed" });
//     }

//     // ✅ Check duplicate email
//     const exist = await User.findOne({ where: { email } });
//     if (exist) {
//       console.log("⚠️ User already exists:", email);
//       return res.status(400).json({ message: "User already exists" });
//     }

//     // ✅ Hash password
//     const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

//     // ✅ Create user
//     const user = await User.create({
//       name,
//       email,
//       password: hashedPassword,
//       role: role || "user",
//       phone,
//       country,
//       city,
//       weddingVenue,
//       weddingDate,
//     });

//     console.log("✅ User created:", user.id);

//     // ✅ Send welcome mail (safe)
//     const mailSent = await mailService.sendMail(
//       email,
//       "Registration Successful 🎉",
//       mailService.templates.registration(name, email, password)
//     );

//     if (mailSent) {
//       console.log("📧 Registration mail sent to:", email);
//     } else {
//       console.log("⚠️ Registration mail failed for:", email);
//     }

//     // ✅ Final response
//     return res.status(201).json({
//       message: "Registration successful",
//       user,
//     });
//   } catch (err) {
//     console.error("❌ Register error:", err.message, err.stack);
//     return res.status(500).json({
//       message: "Server error",
//       error: err.message, // 🔍 Debugging ke liye
//     });
//   }
// };
// // ---------- LOGIN (EMAIL/PASSWORD) ----------
// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ where: { email } });
//     if (!user) return res.status(404).json({ success: false, message: "User not found" });

//     const valid = await bcrypt.compare(password, user.password);
//     if (!valid) return res.status(400).json({ success: false, message: "Invalid credentials" });

//     // Session (optional)
//     if (req.session) {
//       req.session.userId = user.id;
//       req.session.role = user.role;
//       req.session.loggedIn = true;
//     }

//     // JWT Token
//     const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

//     res.json({
//       success: true,
//       message: "Login successful",
//       token,
//       sessionId: req.session?.id,
//       role: user.role,
//       user,
//     });
//   } catch (err) {
//     console.error("❌ Login error:", err);
//     res.status(500).json({ success: false, message: "Server error", error: err.message });
//   }
// };

// // ---------- LOGIN WITH OTP ----------
// exports.loginWithOTP = async (req, res) => {
//   try {
//     const { email, otp } = req.body;
//     const user = await User.findOne({ where: { email } });
//     if (!user) return res.status(404).json({ success: false, message: "User not found" });

//     if (!otp) {
//       const newOtp = await generateOTP(user.id, email);
//       return res.json({ success: true, message: "OTP sent to your email", otp: newOtp });
//     } else {
//       const verified = await verifyOTP(user.id, otp);
//       if (!verified) return res.status(400).json({ success: false, message: "Invalid or expired OTP" });

//       if (req.session) {
//         req.session.userId = user.id;
//         req.session.role = user.role;
//         req.session.loggedIn = true;
//       }

//       const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
//       return res.json({ success: true, message: "OTP login successful", token, sessionId: req.session?.id, role: user.role, user });
//     }
//   } catch (err) {
//     console.error("❌ loginWithOTP error:", err);
//     res.status(500).json({ success: false, message: "Server error", error: err.message });
//   }
// };

// // ---------- GOOGLE LOGIN ----------
// exports.googleAuth = async (req, res) => {
//   try {
//     const { tokenId } = req.body;
//     const ticket = await client.verifyIdToken({ idToken: tokenId, audience: process.env.GOOGLE_CLIENT_ID });
//     const payload = ticket.getPayload();
//     const { email, name, sub } = payload;

//     let user = await User.findOne({ where: { email } });
//     if (!user) {
//       user = await User.create({ name, email, googleId: sub, role: "user" });
//     }

//     if (req.session) {
//       req.session.userId = user.id;
//       req.session.role = user.role;
//       req.session.loggedIn = true;
//     }

//     const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

//     res.json({ success: true, message: "Google login successful", token, sessionId: req.session?.id, role: user.role, user });
//   } catch (err) {
//     console.error("❌ Google auth error:", err);
//     res.status(500).json({ success: false, message: "Google auth error", error: err.message });
//   }
// };

// // ---------- DASHBOARD (Protected) ----------
// exports.dashboard = (req, res) => {
//   if (!req.session?.loggedIn || req.session.role !== "user") {
//     return res.status(403).json({ success: false, message: "Forbidden" });
//   }
//   res.json({ success: true, message: `Welcome User ID: ${req.session.userId}` });
// };

// // ---------- CRUD OPERATIONS ----------
// exports.getAllUsers = async (req, res) => {
//   try {
//     const users = await User.findAll();
//     res.json({ success: true, users });
//   } catch (err) {
//     console.error("❌ getAllUsers error:", err);
//     res.status(500).json({ success: false, message: "Server error", error: err.message });
//   }
// };

// exports.getUserById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const user = await User.findByPk(id);
//     if (!user) return res.status(404).json({ success: false, message: "User not found" });
//     res.json({ success: true, user });
//   } catch (err) {
//     console.error("❌ getUserById error:", err);
//     res.status(500).json({ success: false, message: "Server error", error: err.message });
//   }
// };

// exports.updateUser = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const profileImage = req.files?.profileImage?.[0]?.filename ? `/uploads/user/${req.files.profileImage[0].filename}` : undefined;
//     const coverImage = req.files?.coverImage?.[0]?.filename ? `/uploads/user/${req.files.coverImage[0].filename}` : undefined;

//     const payload = { ...req.body };
//     if (profileImage) payload.profileImage = profileImage;
//     if (coverImage) payload.coverImage = coverImage;

//     await User.update(payload, { where: { id } });
//     const updatedUser = await User.findByPk(id);

//     res.json({ success: true, message: "User updated successfully", user: updatedUser });
//   } catch (err) {
//     console.error("❌ updateUser error:", err);
//     res.status(500).json({ success: false, message: "Server error", error: err.message });
//   }
// };

// exports.softDeleteUser = async (req, res) => {
//   try {
//     const { id } = req.params;
//     await User.update({ status: "deleted" }, { where: { id } });
//     res.json({ success: true, message: "User soft deleted" });
//   } catch (err) {
//     console.error("❌ softDeleteUser error:", err);
//     res.status(500).json({ success: false, message: "Server error", error: err.message });
//   }
// };
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");
const mailService = require("../services/mailService");
const { verifyCaptcha } = require("../services/captchaService") || {};
const { generateOTP, verifyOTP } = require("../services/otpService");
const { OAuth2Client } = require("google-auth-library");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);


// ---------- REGISTER ----------
exports.register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      captchaToken,
      phone,
      country,
      city,
      weddingVenue,
      weddingDate,
    } = req.body;

    console.log("📥 Register request received:", req.body);

    // ✅ Optional captcha validation
    let captchaValid = true;
    try {
      if (typeof verifyCaptcha === "function") {
        captchaValid = await verifyCaptcha(captchaToken);
      }
    } catch (err) {
      console.warn("⚠️ Captcha verification error:", err.message);
      captchaValid = false;
    }

    if (!captchaValid) {
      return res.status(400).json({ success: false, message: "Captcha verification failed" });
    }

    // ✅ Duplicate email check
    const exist = await User.findOne({ where: { email } });
    if (exist) return res.status(400).json({ success: false, message: "User already exists" });

    // ✅ Hash password
    const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

    // ✅ Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "user",
      phone,
      country,
      city,
      weddingVenue,
      weddingDate,
    });

    console.log("✅ User created:", user.id);

    // ✅ Generate JWT token immediately after registration
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // ✅ Send welcome email safely
    try {
      await mailService.sendMail(
        email,
        "Registration Successful 🎉",
        mailService.templates.registration(name, email)
      );
    } catch (mailErr) {
      console.error("❌ Mail send error (ignored for registration):", mailErr.message);
    }

    // ✅ Return response with token
    return res.status(201).json({
      success: true,
      message: "Registration successful",
      token,   // 🔑 include token here
      user,
    });
  } catch (err) {
    console.error("❌ Register error:", err.message, err.stack);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
};

// ---------- LOGIN ----------
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ success: false, message: "Invalid credentials" });

    // JWT token
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ success: true, message: "Login successful", token, role: user.role, user });
  } catch (err) {
    console.error("❌ Login error:", err.message);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// ---------- LOGIN WITH OTP ----------
exports.loginWithOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    if (!otp) {
      const newOtp = await generateOTP(user.id, email);
      return res.json({ success: true, message: "OTP sent to your email", otp: newOtp });
    }

    const verified = await verifyOTP(user.id, otp);
    if (!verified) return res.status(400).json({ success: false, message: "Invalid or expired OTP" });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ success: true, message: "OTP login successful", token, role: user.role, user });

  } catch (err) {
    console.error("❌ loginWithOTP error:", err.message);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// ---------- GOOGLE LOGIN ----------
exports.googleAuth = async (req, res) => {
  try {
    const { tokenId } = req.body;
    const ticket = await client.verifyIdToken({ idToken: tokenId, audience: process.env.GOOGLE_CLIENT_ID });
    const payload = ticket.getPayload();
    const { email, name, sub } = payload;

    let user = await User.findOne({ where: { email } });
    if (!user) user = await User.create({ name, email, googleId: sub, role: "user" });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ success: true, message: "Google login successful", token, role: user.role, user });

  } catch (err) {
    console.error("❌ Google auth error:", err.message);
    res.status(500).json({ success: false, message: "Google auth error", error: err.message });
  }
};

// ---------- DASHBOARD (Protected) ----------
exports.dashboard = (req, res) => {
  if (!req.session?.loggedIn || req.session.role !== "user") {
    return res.status(403).json({ success: false, message: "Forbidden" });
  }
  res.json({ success: true, message: `Welcome User ID: ${req.session.userId}` });
};

// ---------- CRUD OPERATIONS ----------
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json({ success: true, users });
  } catch (err) {
    console.error("❌ getAllUsers error:", err.message);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  } catch (err) {
    console.error("❌ getUserById error:", err.message);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const profileImage = req.files?.profileImage?.[0]?.filename ? `/uploads/user/${req.files.profileImage[0].filename}` : undefined;
    const coverImage = req.files?.coverImage?.[0]?.filename ? `/uploads/user/${req.files.coverImage[0].filename}` : undefined;

    const payload = { ...req.body };
    if (profileImage) payload.profileImage = profileImage;
    if (coverImage) payload.coverImage = coverImage;

    await User.update(payload, { where: { id } });
    const updatedUser = await User.findByPk(id);

    res.json({ success: true, message: "User updated successfully", user: updatedUser });
  } catch (err) {
    console.error("❌ updateUser error:", err.message);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

exports.softDeleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.update({ status: "deleted" }, { where: { id } });
    res.json({ success: true, message: "User soft deleted" });
  } catch (err) {
    console.error("❌ softDeleteUser error:", err.message);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// exports.forgotPassword = async (req, res) => {
//   try {
//     const { email } = req.body;
//     const user = await User.findOne({ where: { email } });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const otp = Math.floor(100000 + Math.random() * 900000).toString();
//     const otpExpires = Date.now() + 10 * 60 * 1000; // 10 mins

//     await user.update({
//       passwordResetToken: otp,      // Sequelize will map to 'password_reset_token'
//       passwordResetExpires: otpExpires, // maps to 'password_reset_expires'
//     });

//     await mailService.sendMail(
//       user.email,
//       "Your OTP",
//       `Your OTP is ${otp}, valid for 10 minutes.`
//     );

//     res.status(200).json({ success: true, message: "OTP sent to email!" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Error sending OTP", error: err.message });
//   }
// };



// exports.resetPassword = async (req, res) => {
//   try {
//     const { email, otp, newPassword } = req.body;

//     const user = await User.findOne({
//       where: {
//         email,
//         passwordResetToken: otp,       // maps to 'password_reset_token'
//         passwordResetExpires: { [require("sequelize").Op.gt]: Date.now() }, // 'password_reset_expires'
//       },
//     });

//     if (!user) return res.status(400).json({ message: "OTP invalid or expired" });

//     const hashedPassword = await bcrypt.hash(newPassword, 10);

//     await user.update({ 
//       password: hashedPassword, 
//       passwordResetToken: null, 
//       passwordResetExpires: null,
//     });

//     const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

//     res.status(200).json({ success: true, token, message: "Password reset successful" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = Date.now() + 10 * 60 * 1000;

    await user.update({ passwordResetToken: otp, passwordResetExpires: otpExpires });

    await mailService.sendMail(user.email, "Your OTP", `Your OTP is ${otp}, valid for 10 minutes.`);
    res.status(200).json({ success: true, message: "OTP sent to email!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error sending OTP", error: err.message });
  }
};

// ---------- RESET PASSWORD ----------
exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({
      where: {
        email,
        passwordResetToken: otp,
        passwordResetExpires: { [require("sequelize").Op.gt]: Date.now() }
      }
    });

    if (!user) return res.status(400).json({ message: "OTP invalid or expired" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await user.update({ password: hashedPassword, passwordResetToken: null, passwordResetExpires: null });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.status(200).json({ success: true, token, message: "Password reset successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
