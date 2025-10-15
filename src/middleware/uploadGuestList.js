const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ensure uploads/guestlist folder exists
const uploadPath = path.join(__dirname, '../uploads/guestlist');
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

// storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath); // save to uploads/guestlist
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, Date.now() + ext); // unique filename
    }
});

// allow only csv/xlsx
const fileFilter = (req, file, cb) => {
    const allowed = ['.csv', '.xls', '.xlsx'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowed.includes(ext)) {
        return cb(new Error('Only CSV and Excel files allowed!'), false);
    }
    cb(null, true);
};

const upload = multer({ storage, fileFilter });

module.exports = upload;
