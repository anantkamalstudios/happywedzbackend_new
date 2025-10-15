const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadPath = path.join(__dirname, "..", "uploads", "photography");
if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadPath),
    filename: (req, file, cb) => {
        const timestamp = Date.now();
        const sanitized = file.originalname.replace(/\s+/g, "_");
        cb(null, `${timestamp}-${sanitized}`);
    },
});

const fileFilter = (req, file, cb) => {
    console.log('File received:', {
        fieldname: file.fieldname,
        originalname: file.originalname,
        mimetype: file.mimetype
    });
    
    if (file.mimetype.startsWith("image/")) {
        cb(null, true);
    } else {
        cb(new Error("Only image files are allowed"), false);
    }
};

const upload = multer({ 
    storage, 
    fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB per file
        files: 60 // Max 60 files
    }
}).any();

// Wrapper with better error handling
module.exports = (req, res, next) => {
    upload(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            console.error('Multer Error:', err);
            return res.status(400).json({
                message: 'File upload error',
                error: err.message,
                code: err.code
            });
        } else if (err) {
            console.error('Upload Error:', err);
            return res.status(400).json({
                message: 'File upload error',
                error: err.message
            });
        }
        
        // Log received files for debugging
        console.log('Files received:', req.files?.map(f => ({
            fieldname: f.fieldname,
            filename: f.filename
        })));
        
        next();
    });
};