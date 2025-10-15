
// const db = require("../models");
// const Navbar = db.Navbar;
// const HeroSection = db.HeroSection;
// const Faq = db.Faq;

// // Create Navbar
// exports.createNavbar = async (req, res) => {
//   try {
//     const navbar = await Navbar.create(req.body);
//     res.status(201).json(navbar);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // Get all Navbars with HeroSection and Faq
// exports.getNavbar = async (req, res) => {
//   try {
//     const navbars = await Navbar.findAll({
//       where: { isDeleted: false },
//       include: [
//         { model: HeroSection, as: "herosections" },
//         { model: Faq, as: "faqs" },
//       ],
//     });
//     res.json(navbars);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // Get Navbar by ID
// exports.getNavbarById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const navbar = await Navbar.findOne({
//       where: { id, isDeleted: false },
//       include: [
//         { model: HeroSection, as: "herosections" },
//         { model: Faq, as: "faqs" },
//       ],
//     });
//     if (!navbar) return res.status(404).json({ error: "Navbar not found" });
//     res.json(navbar);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // Update Navbar
// exports.updateNavbar = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const [updated] = await Navbar.update(req.body, { where: { id } });
//     if (!updated) return res.status(404).json({ error: "Navbar not found" });
//     const updatedNavbar = await Navbar.findByPk(id);
//     res.json(updatedNavbar);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };

// // Soft Delete Navbar
// exports.deleteNavbar = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const [updated] = await Navbar.update({ isDeleted: true }, { where: { id } });
//     if (!updated) return res.status(404).json({ error: "Navbar not found" });
//     res.json({ message: "Navbar soft deleted successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };
const db = require("../models");
const Navbar = db.Navbar;
const HeroSection = db.HeroSection;
const Faq = db.Faq;

// Create Navbar
exports.createNavbar = async (req, res) => {
  try {
    const navbar = await Navbar.create(req.body);
    res.status(201).json(navbar);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all Navbars
exports.getNavbar = async (req, res) => {
  try {
    const navbars = await Navbar.findAll({
      where: { isDeleted: false },
      include: [
        { model: HeroSection, as: "herosections" },
        { model: Faq, as: "faqs" },
      ],
    });
    res.json(navbars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Navbar by ID
exports.getNavbarById = async (req, res) => {
  try {
    const { id } = req.params;
    const navbar = await Navbar.findOne({
      where: { id, isDeleted: false },
      include: [
        { model: HeroSection, as: "herosections" },
        { model: Faq, as: "faqs" },
      ],
    });
    if (!navbar) return res.status(404).json({ error: "Navbar not found" });
    res.json(navbar);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Navbar
exports.updateNavbar = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await Navbar.update(req.body, { where: { id } });
    if (!updated) return res.status(404).json({ error: "Navbar not found" });
    const updatedNavbar = await Navbar.findByPk(id);
    res.json(updatedNavbar);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Soft Delete Navbar
exports.deleteNavbar = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await Navbar.update({ isDeleted: true }, { where: { id } });
    if (!updated) return res.status(404).json({ error: "Navbar not found" });
    res.json({ message: "Navbar soft deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
