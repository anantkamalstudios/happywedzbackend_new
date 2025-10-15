const { UserCard, EinviteCard } = require("../models");

// ✅ Create User Card
exports.createUserCard = async (req, res) => {
  try {
    const { userId, templateCardId, customizedData, cardStatus } = req.body;

    if (!userId || !templateCardId) {
      return res.status(400).json({ success: false, message: "User ID and Template Card ID are required" });
    }

    const template = await EinviteCard.findByPk(templateCardId);
    if (!template) {
      return res.status(404).json({ success: false, message: "Template card not found" });
    }

    const newCard = await UserCard.create({
      user_id: userId,
      template_card_id: templateCardId,
      customized_data: customizedData || {},
      card_status: cardStatus || "draft",
    });

    // Avoid circular include here
    const result = await UserCard.findByPk(newCard.id, {
      include: [{ model: EinviteCard, as: "template" }],
    });

    return res.status(201).json({
      success: true,
      message: "User card created successfully",
      data: result,
    });
  } catch (err) {
    console.error("Create User Card Error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Get All User Cards by userId
exports.getUserCards = async (req, res) => {
  try {
    const { userId, cardStatus, page = 1, limit = 20 } = req.query;
    if (!userId) {
      return res.status(400).json({ success: false, message: "User ID is required" });
    }

    const where = { user_id: parseInt(userId) };
    if (cardStatus) where.card_status = cardStatus;

    const offset = (page - 1) * limit;

    const { count, rows } = await UserCard.findAndCountAll({
      where,
      include: [{ model: EinviteCard, as: "template" }],
      order: [["created_at", "DESC"]],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    return res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (err) {
    console.error("Get User Cards Error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Get by ID
exports.getUserCardById = async (req, res) => {
  try {
    const card = await UserCard.findByPk(req.params.id, {
      include: [{ model: EinviteCard, as: "template" }],
    });

    if (!card) {
      return res.status(404).json({ success: false, message: "User card not found" });
    }

    return res.status(200).json({ success: true, data: card });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Update
exports.updateUserCard = async (req, res) => {
  try {
    const { id } = req.params;
    const { customizedData, cardStatus } = req.body;

    const card = await UserCard.findByPk(id);
    if (!card) {
      return res.status(404).json({ success: false, message: "User card not found" });
    }

    await card.update({
      customized_data: customizedData || card.customized_data,
      card_status: cardStatus || card.card_status,
    });

    return res.status(200).json({
      success: true,
      message: "User card updated successfully",
      data: card,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Delete
exports.deleteUserCard = async (req, res) => {
  try {
    const card = await UserCard.findByPk(req.params.id);
    if (!card) {
      return res.status(404).json({ success: false, message: "User card not found" });
    }

    await card.destroy();
    return res.status(200).json({ success: true, message: "User card deleted successfully" });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Increment Download Count
exports.incrementDownloadCount = async (req, res) => {
  try {
    const card = await UserCard.findByPk(req.params.id);
    if (!card) {
      return res.status(404).json({ success: false, message: "User card not found" });
    }

    await card.increment("download_count");
    await card.update({ is_downloaded: true });

    return res.status(200).json({
      success: true,
      message: "Download count updated successfully",
      data: { download_count: card.download_count + 1 },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};










// const { UserCard, EinviteCard } = require("../models");
// const { Op } = require("sequelize");

// exports.createUserCard = async (req, res) => {
//   try {
//     let { userId, templateCardId, customizedData, cardStatus } = req.body;

//     if (!userId || !templateCardId) {
//       return res.status(400).json({ success: false, message: "User ID and Template Card ID are required" });
//     }

//     userId = parseInt(userId, 10);
//     if (isNaN(userId)) {
//       return res.status(400).json({ success: false, message: "User ID must be an integer" });
//     }

//     const template = await EinviteCard.findByPk(templateCardId);
//     if (!template) return res.status(404).json({ success: false, message: "Template card not found" });

//     // const newCard = await UserCard.create({
//     //   userId,
//     //   templateCardId,
//     //   customizedData: customizedData || {},
//     //   cardStatus: cardStatus || "draft",
//     // });
//   const newCard = await UserCard.create({
//   user_id: userId,
//   template_card_id: templateCardId,
//   customized_data: customizedData || {},
//   card_status: cardStatus || "draft",
// });



//     const result = await UserCard.findByPk(newCard.id, { include: [{ model: EinviteCard, as: "template" }] });
//     res.status(201).json({ success: true, message: "User card created successfully", data: result });
//   } catch (err) {
//     console.error("Create User Card Error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// exports.getUserCards = async (req, res) => {
//   try {
//     const { userId, cardStatus, page = 1, limit = 20 } = req.query;
//     if (!userId) return res.status(400).json({ success: false, message: "User ID is required" });

//     const where = { userId: parseInt(userId, 10) };
//     if (cardStatus) where.cardStatus = cardStatus;

//     const offset = (page - 1) * limit;
//     const { count, rows } = await UserCard.findAndCountAll({
//       where,
//       include: [{ model: EinviteCard, as: "template" }],
//       order: [["created_at", "DESC"]],
//       limit: parseInt(limit),
//       offset,
//     });

//     res.status(200).json({
//       success: true,
//       data: rows,
//       pagination: {
//         total: count,
//         page: parseInt(page),
//         limit: parseInt(limit),
//         totalPages: Math.ceil(count / limit),
//       },
//     });
//   } catch (err) {
//     console.error("Get User Cards Error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// exports.getUserCardById = async (req, res) => {
//   try {
//     const card = await UserCard.findByPk(req.params.id, {
//       include: [{ model: EinviteCard, as: "template" }],
//     });
//     if (!card) return res.status(404).json({ success: false, message: "User card not found" });
//     res.status(200).json({ success: true, data: card });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// exports.updateUserCard = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { customizedData, cardStatus } = req.body;

//     const card = await UserCard.findByPk(id);
//     if (!card) return res.status(404).json({ success: false, message: "User card not found" });

//     await card.update({ customizedData, cardStatus });
//     res.status(200).json({ success: true, message: "User card updated successfully", data: card });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// exports.deleteUserCard = async (req, res) => {
//   try {
//     const card = await UserCard.findByPk(req.params.id);
//     if (!card) return res.status(404).json({ success: false, message: "User card not found" });

//     await card.destroy();
//     res.status(200).json({ success: true, message: "User card deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// exports.incrementDownloadCount = async (req, res) => {
//   try {
//     const card = await UserCard.findByPk(req.params.id);
//     if (!card) return res.status(404).json({ success: false, message: "User card not found" });

//     await card.update({
//       isDownloaded: true,
//       downloadCount: card.downloadCount + 1,
//     });

//     res.status(200).json({
//       success: true,
//       message: "Download count updated successfully",
//       data: { downloadCount: card.downloadCount },
//     });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };
