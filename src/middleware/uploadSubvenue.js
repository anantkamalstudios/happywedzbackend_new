"use strict";

const fs = require("fs");
const path = require("path");
const multer = require("multer");

const uploadDir = path.join(process.cwd(), "uploads", "subvenue");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname || "");
        const base = path
            .basename(file.originalname || "", ext)
            .replace(/\s+/g, "-");
        cb(null, `${Date.now()}-${base}${ext}`);
    },
});

const fileFilter = (req, file, cb) => {
    if (/image\/(png|jpe?g|webp|gif|avif)$/i.test(file.mimetype))
        return cb(null, true);
    cb(new Error("Only image files are allowed"));
};

module.exports = multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 },
});
