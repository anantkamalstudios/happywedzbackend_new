const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ✅ Upload folder for photography
const uploadPath = path.join(__dirname, "../uploads/photography");

// ✅ Ensure folder exists (for CPanel)
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
  console.log("✅ Created photography uploads folder:", uploadPath);
}

// ✅ Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const prefix =
      file.fieldname === "thumbnails" ? "thumb" : "photo";
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueName = `${prefix}-${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${ext}`;
    cb(null, uniqueName);
  },
});

// ✅ Validate file extension
const checkFileType = (file, cb) => {
  const allowedExt = [".jpg", ".jpeg", ".png", ".gif", ".jfif", ".webp"];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedExt.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"));
  }
};

// ✅ Multer setup
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (req, file, cb) => checkFileType(file, cb),
});

module.exports = upload;
