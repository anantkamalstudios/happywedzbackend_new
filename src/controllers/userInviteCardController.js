const { UserInviteCard, EinviteCard } = require("../models");

// ✅ Create
exports.createUserInviteCard = async (req, res) => {
  try {
    const { userId, templateCardId, customizedData, cardStatus } = req.body;

    if (!userId || !templateCardId) {
      return res.status(400).json({ success: false, message: "User ID and Template Card ID are required" });
    }

    const template = await EinviteCard.findByPk(templateCardId);
    if (!template) return res.status(404).json({ success: false, message: "Template card not found" });

    const newCard = await UserInviteCard.create({
      user_id: userId,
      template_card_id: templateCardId,
      customized_data: customizedData || {},
      card_status: cardStatus || "draft",
    });

    const result = await UserInviteCard.findByPk(newCard.id, {
      include: [{ model: EinviteCard, as: "template" }],
    });

    return res.status(201).json({
      success: true,
      message: "User invite card created successfully",
      data: result,
    });
  } catch (err) {
    console.error("Create UserInviteCard Error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Get all cards
exports.getUserInviteCards = async (req, res) => {
  try {
    const { userId, cardStatus, page = 1, limit = 20 } = req.query;
    if (!userId) return res.status(400).json({ success: false, message: "User ID is required" });

    const where = { user_id: parseInt(userId) };
    if (cardStatus) where.card_status = cardStatus;

    const offset = (page - 1) * limit;
    const { count, rows } = await UserInviteCard.findAndCountAll({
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
    console.error("Get UserInviteCards Error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Get by ID
exports.getUserInviteCardById = async (req, res) => {
  try {
    const card = await UserInviteCard.findByPk(req.params.id, {
      include: [{ model: EinviteCard, as: "template" }],
    });

    if (!card) return res.status(404).json({ success: false, message: "User invite card not found" });

    return res.status(200).json({ success: true, data: card });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Update
exports.updateUserInviteCard = async (req, res) => {
  try {
    const { id } = req.params;
    const { customizedData, cardStatus } = req.body;

    const card = await UserInviteCard.findByPk(id);
    if (!card) return res.status(404).json({ success: false, message: "User invite card not found" });

    await card.update({
      customized_data: customizedData || card.customized_data,
      card_status: cardStatus || card.card_status,
    });

    return res.status(200).json({
      success: true,
      message: "User invite card updated successfully",
      data: card,
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Delete
exports.deleteUserInviteCard = async (req, res) => {
  try {
    const card = await UserInviteCard.findByPk(req.params.id);
    if (!card) return res.status(404).json({ success: false, message: "User invite card not found" });

    await card.destroy();
    return res.status(200).json({ success: true, message: "User invite card deleted successfully" });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Increment download count
exports.incrementDownloadCount = async (req, res) => {
  try {
    const card = await UserInviteCard.findByPk(req.params.id);
    if (!card) return res.status(404).json({ success: false, message: "User invite card not found" });

    await card.increment("download_count");
    await card.update({ is_downloaded: true });

    const updatedCard = await UserInviteCard.findByPk(card.id);

    return res.status(200).json({
      success: true,
      message: "Download count updated successfully",
      data: { download_count: updatedCard.download_count },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
