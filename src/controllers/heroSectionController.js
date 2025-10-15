// const db = require('../models');
// const HeroSection = db.HeroSection;
// const Navbar = db.Navbar;
// const fs = require('fs');
// const path = require('path');
// const axios = require('axios');

// // Helper: download image from URL
// async function saveImageFromUrl(url, filename) {
//   const response = await axios.get(url, { responseType: 'arraybuffer' });
//   const filePath = path.join(__dirname, '../uploads', filename);
//   fs.writeFileSync(filePath, response.data);
//   return filename;
// }

// // CREATE
// exports.createHeroSection = async (req, res) => {
//   try {
//     const { title, subtitle, navbar_id, image_url } = req.body;

//     if (!navbar_id) return res.status(400).json({ error: 'Provide navbar_id' });

//     const navbar = await Navbar.findByPk(navbar_id);
//     if (!navbar) return res.status(404).json({ error: 'Navbar not found' });

//     let image = null;

//     if (req.file) {
//       image = req.file.filename; // uploaded file
//     } else if (image_url) {
//       const filename = 'hero_' + Date.now() + path.extname(image_url);
//       await saveImageFromUrl(image_url, filename);
//       image = filename;
//     }

//     const heroSection = await HeroSection.create({
//       title,
//       subtitle,
//       navbar_id,
//       image,
//     });

//     res.json({ message: 'HeroSection created successfully', heroSection });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // GET ALL
// exports.getHeroSections = async (_req, res) => {
//   try {
//     const heroSections = await HeroSection.findAll({
//       where: { is_deleted: false },
//       include: [{ model: Navbar, as: 'navbar' }],
//     });
//     res.json(heroSections);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // UPDATE
// exports.updateHeroSection = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const data = req.body;

//     if (req.file) data.image = req.file.filename;
//     else if (data.image_url) {
//       const filename = 'hero_' + Date.now() + path.extname(data.image_url);
//       await saveImageFromUrl(data.image_url, filename);
//       data.image = filename;
//     }

//     await HeroSection.update(data, { where: { id } });
//     res.json({ message: 'HeroSection updated' });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // SOFT DELETE
// exports.deleteHeroSection = async (req, res) => {
//   try {
//     const { id } = req.params;
//     await HeroSection.update({ is_deleted: true }, { where: { id } });
//     res.json({ message: 'HeroSection soft deleted' });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
const db = require('../models');
const HeroSection = db.HeroSection;
const Navbar = db.Navbar;
const fs = require('fs');
const path = require('path');
const axios = require('axios');

// Upload folder
const UPLOAD_FOLDER = path.join(__dirname, '../uploads/herosection');

// Ensure folder exists
if (!fs.existsSync(UPLOAD_FOLDER)) fs.mkdirSync(UPLOAD_FOLDER, { recursive: true });

// Helper: download image from URL
async function saveImageFromUrl(url) {
  const ext = path.extname(url.split('?')[0]) || '.jpg';
  const filename = 'hero_' + Date.now() + ext;
  const filePath = path.join(UPLOAD_FOLDER, filename);

  const response = await axios.get(url, { responseType: 'arraybuffer' });
  fs.writeFileSync(filePath, response.data);
  return filename;
}

// CREATE HeroSection
exports.createHeroSection = async (req, res) => {
  try {
    const { title, subtitle, navbar_id, image_url } = req.body;

    if (!navbar_id) return res.status(400).json({ error: 'Provide navbar_id' });

    const navbar = await Navbar.findByPk(navbar_id);
    if (!navbar) return res.status(404).json({ error: 'Navbar not found' });

    let image = null;
    if (req.file) image = req.file.filename;
    else if (image_url) image = await saveImageFromUrl(image_url);

    const heroSection = await HeroSection.create({
      title,
      subtitle,
      navbar_id,
      image,
      is_deleted: false,
    });

    res.status(201).json({ message: 'HeroSection created successfully', heroSection });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL HeroSections
exports.getHeroSections = async (_req, res) => {
  try {
    const heroSections = await HeroSection.findAll({
      where: { is_deleted: false },
      include: [{ model: Navbar, as: 'navbar' }],
    });
    res.json(heroSections);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE HeroSection
exports.updateHeroSection = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    if (req.file) data.image = req.file.filename;
    else if (data.image_url) data.image = await saveImageFromUrl(data.image_url);

    await HeroSection.update(data, { where: { id } });

    res.json({ message: 'HeroSection updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// SOFT DELETE HeroSection
exports.deleteHeroSection = async (req, res) => {
  try {
    const { id } = req.params;
    await HeroSection.update({ is_deleted: true }, { where: { id } });
    res.json({ message: 'HeroSection soft deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
