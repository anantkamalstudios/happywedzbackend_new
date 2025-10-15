const multer = require("multer");
const path = require("path");
const fs = require("fs");

const createEinviteUpload = () => {
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      const uploadDir = path.join(process.cwd(), "uploads", "einvites");
      try {
        fs.mkdirSync(uploadDir, { recursive: true });
      } catch (_) {}
      cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"));
    },
  });

  const fileFilter = (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only JPEG, PNG, WEBP allowed!"), false);
    }
  };

  return multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: fileFilter,
  });
};

module.exports = createEinviteUpload();
