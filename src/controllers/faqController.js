// // src/controllers/faqController.js
// const { Faq, Navbar, sequelize } = require('../models');

// /**
//  * Create FAQ
//  * Body may contain either:
//  *  - { question, answer, type }    // backend will lookup Navbar by type
//  *  - { question, answer, navbarId} // direct FK
//  */
// exports.createFaq = async (req, res) => {
//   const t = await sequelize.transaction();
//   try {
//     const { question, answer, type, navbarId } = req.body;

//     if (!question || !answer) {
//       await t.rollback();
//       return res.status(400).json({ error: 'question and answer are required' });
//     }

//     // resolve navbar id
//     let fk = navbarId;
//     if (!fk) {
//       if (!type) {
//         await t.rollback();
//         return res.status(400).json({ error: 'Provide navbarId or type' });
//       }
//       const navbar = await Navbar.findOne({
//         where: { type, isDeleted: false }
//       });
//       if (!navbar) {
//         await t.rollback();
//         return res.status(404).json({ error: `Navbar with type "${type}" not found` });
//       }
//       fk = navbar.id;
//     } else {
//       // validate navbarId exists and not deleted
//       const navbar = await Navbar.findOne({ where: { id: fk, isDeleted: false } });
//       if (!navbar) {
//         await t.rollback();
//         return res.status(404).json({ error: `Navbar with id "${fk}" not found` });
//       }
//     }

//     const faq = await Faq.create(
//       {
//         question,
//         answer,
//         navbarId: fk // model maps field -> 'navbar_id'
//       },
//       { transaction: t }
//     );

//     await t.commit();
//     return res.status(201).json(faq);
//   } catch (err) {
//     await t.rollback();
//     console.error('createFaq error:', err);
//     return res.status(500).json({ error: err.message || 'Internal server error' });
//   }
// };

// /**
//  * Get FAQs by navbar type
//  * GET /api/faqs/:type
//  */
// exports.getFaqsByType = async (req, res) => {
//   try {
//     const { type } = req.params;
//     if (!type) return res.status(400).json({ error: 'type param required' });

//     const navbar = await Navbar.findOne({ where: { type, isDeleted: false } });
//     if (!navbar) return res.status(404).json({ error: `Navbar type "${type}" not found` });

//     const faqs = await Faq.findAll({
//       where: { navbarId: navbar.id, isDeleted: false }
//     });

//     return res.json(faqs);
//   } catch (err) {
//     console.error('getFaqsByType error:', err);
//     return res.status(500).json({ error: err.message || 'Internal server error' });
//   }
// };

// /**
//  * Get all FAQs (optionally filtered by navbarId query param)
//  * GET /api/faqs?navbarId=1
//  */
// exports.getAllFaqs = async (req, res) => {
//   try {
//     const { navbarId } = req.query;
//     const where = { isDeleted: false };
//     if (navbarId) where.navbarId = navbarId;

//     const faqs = await Faq.findAll({ where, order: [['createdAt', 'DESC']] });
//     return res.json(faqs);
//   } catch (err) {
//     console.error('getAllFaqs error:', err);
//     return res.status(500).json({ error: err.message || 'Internal server error' });
//   }
// };

// /**
//  * Get single FAQ by id
//  * GET /api/faqs/id/:id
//  */
// exports.getFaqById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const faq = await Faq.findOne({ where: { id, isDeleted: false } });
//     if (!faq) return res.status(404).json({ error: 'FAQ not found' });
//     return res.json(faq);
//   } catch (err) {
//     console.error('getFaqById error:', err);
//     return res.status(500).json({ error: err.message || 'Internal server error' });
//   }
// };

// /**
//  * Update FAQ
//  * PUT /api/faqs/:id
//  * Body can contain { question, answer, type } or { question, answer, navbarId }
//  */
// exports.updateFaq = async (req, res) => {
//   const t = await sequelize.transaction();
//   try {
//     const { id } = req.params;
//     const { question, answer, type, navbarId } = req.body;

//     const faq = await Faq.findOne({ where: { id, isDeleted: false } });
//     if (!faq) {
//       await t.rollback();
//       return res.status(404).json({ error: 'FAQ not found' });
//     }

//     const updates = {};
//     if (question !== undefined) updates.question = question;
//     if (answer !== undefined) updates.answer = answer;

//     // optionally change navbar association by type or id
//     if (navbarId || type) {
//       let fk = navbarId;
//       if (!fk) {
//         const navbar = await Navbar.findOne({ where: { type, isDeleted: false } });
//         if (!navbar) {
//           await t.rollback();
//           return res.status(404).json({ error: `Navbar type "${type}" not found` });
//         }
//         fk = navbar.id;
//       } else {
//         const navbar = await Navbar.findOne({ where: { id: fk, isDeleted: false } });
//         if (!navbar) {
//           await t.rollback();
//           return res.status(404).json({ error: `Navbar id "${fk}" not found` });
//         }
//       }
//       updates.navbarId = fk;
//     }

//     await faq.update(updates, { transaction: t });
//     await t.commit();
//     return res.json(faq);
//   } catch (err) {
//     await t.rollback();
//     console.error('updateFaq error:', err);
//     return res.status(500).json({ error: err.message || 'Internal server error' });
//   }
// };

// /**
//  * Soft delete FAQ
//  * DELETE /api/faqs/:id
//  */
// exports.deleteFaq = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const faq = await Faq.findOne({ where: { id, isDeleted: false } });
//     if (!faq) return res.status(404).json({ error: 'FAQ not found' });

//     await faq.update({ isDeleted: true });
//     return res.json({ message: 'FAQ soft deleted' });
//   } catch (err) {
//     console.error('deleteFaq error:', err);
//     return res.status(500).json({ error: err.message || 'Internal server error' });
//   }
// };

// /**
//  * Hard delete (optional)
//  * DELETE /api/faqs/:id/hard
//  */
// exports.hardDeleteFaq = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const faq = await Faq.findByPk(id);
//     if (!faq) return res.status(404).json({ error: 'FAQ not found' });

//     await faq.destroy();
//     return res.json({ message: 'FAQ permanently deleted' });
//   } catch (err) {
//     console.error('hardDeleteFaq error:', err);
//     return res.status(500).json({ error: err.message || 'Internal server error' });
//   }
// };
const db = require("../models");
const Faq = db.Faq;
const Navbar = db.Navbar;

// --- Create FAQ ---
exports.createFaq = async (req, res) => {
  try {
    const { navbarId, type, question, answer } = req.body;

    // Require either navbarId or type
    if (!navbarId && !type) {
      return res.status(400).json({ error: "Provide navbarId or type" });
    }

    // Find the navbar
    const navbar = navbarId
      ? await Navbar.findByPk(navbarId)
      : await Navbar.findOne({ where: { type, is_deleted: false } });

    if (!navbar) {
      return res
        .status(404)
        .json({ error: `Navbar ${type ? `with type "${type}"` : ""} not found` });
    }

    // Create FAQ
    const faq = await Faq.create({
      question,
      answer,
      navbar_id: navbar.id,
    });

    res.status(201).json({ message: 'FAQ successfully added', faq });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- Get all FAQs ---
exports.getFaqs = async (req, res) => {
  try {
    const faqs = await Faq.findAll({
      where: { is_deleted: false },
      include: [{ model: Navbar, as: "navbar" }],
    });
    res.json({ message: 'FAQs fetched successfully', faqs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- Get FAQ by ID ---
exports.getFaqById = async (req, res) => {
  try {
    const { id } = req.params;
    const faq = await Faq.findOne({
      where: { id, is_deleted: false },
      include: [{ model: Navbar, as: "navbar" }],
    });
    if (!faq) return res.status(404).json({ error: "FAQ not found" });
    res.json(faq);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- Update FAQ ---
exports.updateFaq = async (req, res) => {
  try {
    const { id } = req.params;
    const { navbarId, type } = req.body;

    // Optional: update navbar_id if provided
    let navbar;
    if (navbarId || type) {
      navbar = navbarId
        ? await Navbar.findByPk(navbarId)
        : await Navbar.findOne({ where: { type, is_deleted: false } });

      if (!navbar) {
        return res
          .status(404)
          .json({ error: `Navbar ${type ? `with type "${type}"` : ""} not found` });
      }
    }

    const updatedData = { ...req.body };
    if (navbar) updatedData.navbar_id = navbar.id;

    const [updated] = await Faq.update(updatedData, { where: { id } });

    if (!updated) return res.status(404).json({ error: "FAQ not found" });

    const updatedFaq = await Faq.findByPk(id);

    res.json({ message: 'FAQs updated successfully', updatedFaq });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- Soft Delete FAQ ---
exports.deleteFaq = async (req, res) => {
  try {
    const { id } = req.params;
    const [deleted] = await Faq.update({ is_deleted: true }, { where: { id } });

    if (!deleted) return res.status(404).json({ error: "FAQ not found" });

    res.json({ message: "FAQ soft deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
