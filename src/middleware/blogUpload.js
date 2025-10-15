// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");

// // 📂 uploads/blog folder create ho agar nahi hai
// const uploadDir = path.join(__dirname, "../uploads/blog");
// if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
// }

// // ✅ Storage config
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, uploadDir);
//     },
//     filename: (req, file, cb) => {
//         const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
//         cb(null, uniqueName + path.extname(file.originalname));
//     },
// });

// // ✅ File filter (only images)
// const fileFilter = (req, file, cb) => {
//     const allowed = /jpeg|jpg|png|webp/;
//     const ext = path.extname(file.originalname).toLowerCase();
//     if (allowed.test(ext)) {
//         cb(null, true);
//     } else {
//         cb(new Error("Only .jpeg, .jpg, .png, .webp files are allowed"), false);
//     }
// };

// // ✅ Multer instance (single image only)
// const upload = multer({
//     storage,
//     fileFilter,
//     limits: { fileSize: 2 * 1024 * 1024 }, // 2MB limit
// });

    // // module.exports = upload.single("images"); // 👈 single file with field name 'image'
    // const multer = require("multer");
    // const path = require("path");
    // const fs = require("fs");
    
    // const uploadDir = path.join(__dirname, "../uploads/blog");
    // if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    
    // const storage = multer.diskStorage({
    //     destination: (req, file, cb) => cb(null, uploadDir),
    //     filename: (req, file, cb) => {
    //         const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    //         cb(null, uniqueName + path.extname(file.originalname));
    //     },
    // });
    
    // const fileFilter = (req, file, cb) => {
    //     const allowed = /jpeg|jpg|png|webp/;
    //     const ext = path.extname(file.originalname).toLowerCase();
    //     if (allowed.test(ext)) cb(null, true);
    //     else cb(new Error("Only .jpeg, .jpg, .png, .webp files are allowed"), false);
    // };
    
    // module.exports = multer({
    //     storage,
    //     fileFilter,
    //     limits: { fileSize: 2 * 1024 * 1024 },
    // }).single("images"); // single file field name 'images'











// 
// upload.js
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDir = path.join(__dirname, "../uploads/blog");

// Create the upload directory if it doesn't exist
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer's storage and filename
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueName + path.extname(file.originalname));
    },
});

// File filter to only accept certain types
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.test(ext)) {
        cb(null, true);
    } else {
        cb(new Error("Only .jpeg, .jpg, .png, .webp files are allowed"), false);
    }
};

// Initialize multer with storage, file filter, and size limit
module.exports = multer({
    storage,
    fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 }, // Max file size 2MB
}).single("images"); // Expect single file field named 'images'
