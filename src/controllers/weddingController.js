
// const { RealWedding } = require('../models');
// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');
// const slugify = require('slugify');

// // Multer storage setup
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     const dir = path.join(__dirname, '../../uploads/realweddingimages');
//     if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
//     cb(null, dir);
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + '-' + file.originalname);
//   }
// });

// const upload = multer({ storage });
// exports.uploadFiles = upload.fields([
//   { name: 'coverPhoto', maxCount: 1 },
//   { name: 'highlightPhotos', maxCount: 5 },
//   { name: 'allPhotos', maxCount: 10 }
// ]);

// // Generate unique slug
// async function generateUniqueSlug(title) {
//   let baseSlug = slugify(title, { lower: true, strict: true });
//   let slug = baseSlug;
//   let counter = 1;

//   while (await RealWedding.findOne({ where: { slug } })) {
//     slug = `${baseSlug}-${counter}`;
//     counter++;
//   }
//   return slug;
// }

// // Create wedding
// exports.createWedding = async (req, res) => {
//   try {
//     const {
//       title,
//       weddingDate,
//       city,
//       venues,
//       brideName,
//       brideBio,
//       groomName,
//       groomBio,
//       story,
//       events,
//       vendors,
//       themes,
//       brideOutfit,
//       groomOutfit,
//       specialMoments,
//       photographer,
//       makeup,
//       decor,
//       additionalCredits
//     } = req.body;

//     // Upload files
//     const coverPhoto = req.files.coverPhoto ? '/uploads/realweddingimages/' + req.files.coverPhoto[0].filename : null;
//     const highlightPhotos = req.files.highlightPhotos ? req.files.highlightPhotos.map(f => '/uploads/realweddingimages/' + f.filename) : [];
//     const allPhotos = req.files.allPhotos ? req.files.allPhotos.map(f => '/uploads/realweddingimages/' + f.filename) : [];

//     // Generate unique slug
//     const slug = await generateUniqueSlug(title);

//     const wedding = await RealWedding.create({
//       userId: req.user.id,
//       title,
//       slug,
//       date: weddingDate,
//       city,
//       venues: venues ? venues.split(',') : [],
//       bride: brideName || null,
//       groom: groomName || null,
//       story: story || null,
//       events: events ? JSON.parse(events) : [],
//       vendors: vendors ? JSON.parse(vendors) : [],
//       coverPhoto,
//       highlights: highlightPhotos,
//       gallery: allPhotos,
//       themes: themes ? themes.split(',') : [],
//       brideOutfit: brideOutfit || null,
//       groomOutfit: groomOutfit || null,
//       specialMoments: specialMoments || null,
//       photographer: photographer || null,
//       makeup: makeup || null,
//       decor: decor || null,
//       credits: additionalCredits ? additionalCredits.split(',') : [],
//       status: 'pending'
//     });

//     res.status(201).json({ message: 'Wedding created successfully', wedding });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };

// exports.getWeddings = async (req, res) => {
//   try {
//     const weddings = await RealWedding.findAll({ where: { status: 'published' } });
//     res.json(weddings);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // -------------------
// // Admin updates wedding status
// // -------------------
// exports.updateWeddingStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body; // 'pending' or 'published'

//     const wedding = await RealWedding.findByPk(id);
//     if (!wedding) return res.status(404).json({ message: 'Wedding not found' });

//     wedding.status = status;
//     await wedding.save();

//     // Notify user via email if published
//     if (status === 'published') {
//       const user = await User.findByPk(wedding.userId);
//       if (user?.email) {
//         const transporter = nodemailer.createTransport({
//           service: 'gmail',
//           auth: { user: process.env.SMTP_EMAIL, pass: process.env.SMTP_PASSWORD }
//         });

//         const mailOptions = {
//           from: process.env.SMTP_EMAIL,
//           to: user.email,
//           subject: 'Your Wedding is Published',
//           text: `Hi ${user.name}, your wedding "${wedding.title}" has been published.`
//         };

//         transporter.sendMail(mailOptions, (err, info) => {
//           if (err) console.error('Error sending mail:', err.message);
//           else console.log('User notified via email:', info.response);
//         });
//       }
//     }

//     res.json({ message: 'Wedding status updated', wedding });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // -------------------
// // Admin deletes a wedding
// // -------------------
// exports.deleteWedding = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const wedding = await RealWedding.findByPk(id);
//     if (!wedding) return res.status(404).json({ message: 'Wedding not found' });

//     await wedding.destroy();
//     res.json({ message: 'Wedding deleted successfully' });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
const { RealWeddingDetail } = require('../models');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const slugify = require('slugify'); // npm i slugify

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../../uploads/realwedding');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Middleware to handle uploads
exports.uploadFiles = upload.fields([
  { name: 'coverPhoto', maxCount: 1 },
  { name: 'highlightPhotos', maxCount: 5 },
  { name: 'allPhotos', maxCount: 10 }
]);

// Create wedding
exports.createWedding = async (req, res) => {
  try {
    const {
      title, weddingDate, city, venues,
      brideName, brideBio, groomName, groomBio,
      story, events, vendors, themes,
      brideOutfit, groomOutfit, specialMoments,
      photographer, makeup, decor, additionalCredits
    } = req.body;

    // File paths
    const coverPhoto = req.files.coverPhoto ? '/uploads/realwedding/' + req.files.coverPhoto[0].filename : null;
    const highlightPhotos = req.files.highlightPhotos ? req.files.highlightPhotos.map(f => '/uploads/realwedding/' + f.filename) : [];
    const allPhotos = req.files.allPhotos ? req.files.allPhotos.map(f => '/uploads/realwedding/' + f.filename) : [];

    // Generate unique slug
    let baseSlug = slugify(title || 'wedding', { lower: true });
    let slug = baseSlug;
    let counter = 1;
    while (await RealWeddingDetail.findOne({ where: { slug } })) {
      slug = `${baseSlug}-${counter++}`;
    }

    const wedding = await RealWeddingDetail.create({
      user_id: req.user.id,
      user_email: req.user.email,
      title,
      slug,
      weddingDate,
      city,
      venues: venues ? JSON.parse(venues) : [],
      brideName,
      brideBio,
      groomName,
      groomBio,
      story,
      events: events ? JSON.parse(events) : [],
      vendors: vendors ? JSON.parse(vendors) : [],
      coverPhoto,
      highlightPhotos,
      allPhotos,
      themes: themes ? JSON.parse(themes) : [],
      brideOutfit,
      groomOutfit,
      specialMoments,
      photographer,
      makeup,
      decor,
      additionalCredits: additionalCredits ? JSON.parse(additionalCredits) : [],
      status: 'pending',
      featured: false
    });

    res.status(201).json({ message: 'Wedding created successfully', wedding });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// Get all weddings (admin or public)
exports.getWeddings = async (req, res) => {
  try {
    const weddings = await RealWeddingDetail.findAll();
    res.json(weddings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update status (admin)
exports.updateWeddingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const wedding = await RealWeddingDetail.findByPk(id);
    if (!wedding) return res.status(404).json({ message: 'Wedding not found' });
    wedding.status = status;
    await wedding.save();
    res.json({ message: 'Wedding status updated', wedding });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete wedding (admin)
exports.deleteWedding = async (req, res) => {
  try {
    const { id } = req.params;
    const wedding = await RealWeddingDetail.findByPk(id);
    if (!wedding) return res.status(404).json({ message: 'Wedding not found' });
    await wedding.destroy();
    res.json({ message: 'Wedding deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
