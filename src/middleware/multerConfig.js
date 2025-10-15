// // middleware/multerConfig.js
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");

// // Ensure uploads folder exists
// const uploadPath = path.join(__dirname, "../../uploads/blogs");
// if (!fs.existsSync(uploadPath)) {
//   fs.mkdirSync(uploadPath, { recursive: true });
// }

// // Configure multer storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, uploadPath);
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   }
// });

// // Validate file extension (skip MIME check)
// const checkFileType = (file, cb) => {
//   const allowedExt = [".jpg", ".jpeg", ".png", ".gif", ".jfif", ".webp"];
//   const ext = path.extname(file.originalname).toLowerCase();
//   if (allowedExt.includes(ext)) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only image files are allowed!"));
//   }
// };

// // Final multer setup
// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     checkFileType(file, cb);
//   }
// });

// module.exports = upload;

const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ✅ Ensure photography upload folder exists
const uploadPath = path.join(__dirname, "../../uploads/photography");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// ✅ Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

// ✅ Check file types
const checkFileType = (file, cb) => {
  const allowedExt = [".jpg", ".jpeg", ".png", ".gif", ".jfif", ".webp"];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedExt.includes(ext)) cb(null, true);
  else cb(new Error("Only image files are allowed!"));
};

// ✅ Multer instance
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => checkFileType(file, cb),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

module.exports = upload;














