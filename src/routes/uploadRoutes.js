// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/upload");

// // Single upload
// router.post("/:model", upload.single("image"), (req, res) => {
//     if (!req.file) return res.status(400).json({ message: "No file uploaded" });

//     const filePath = `/uploads/${req.params.model}/${req.file.filename}`;

//     res.json({
//         success: true,
//         filePath, // Save this path in DB
//     });
// });

// // Multiple upload
// router.post("/:model/multiple", upload.array("images", 10), (req, res) => {
//     if (!req.files || req.files.length === 0) {
//         return res.status(400).json({ message: "No files uploaded" });
//     }

//     const files = req.files.map(f => `/uploads/${req.params.model}/${f.filename}`);
//     res.json({ success: true, files });
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

// Upload multiple images for heroes
router.post("/heroes", upload.array("images", 10), (req, res) => {
    try {
        const filePaths = req.files.map(file => file.filename); // only filenames for DB
        res.json({
            message: "Images uploaded successfully",
            images: filePaths
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
