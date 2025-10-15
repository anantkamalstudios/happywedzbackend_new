
const EinviteCard = require("../models/EinviteCard");
const { Op } = require("sequelize");
const fs = require("fs");
const path = require("path");

function stripDomain(url) {
  if (!url) return url;
  return url.replace(/^https?:\/\/(www\.)?happywedz\.com/, "");
}

function normalizeEditableFields(input) {
  if (input == null) return undefined;
  if (Array.isArray(input)) return input;
  if (typeof input === "string") {
    try {
      const parsed = JSON.parse(input);
      if (!Array.isArray(parsed)) throw new Error("Invalid editable fields JSON format");
      return parsed;
    } catch {
      throw new Error("Invalid editable fields JSON format");
    }
  }
  throw new Error("Invalid editable fields JSON format");
}
exports.createInstanceFromTemplate = async (req, res) => {
  try {
    const {
      originalTemplateId,
      ownerUserId,
      name,
      cardType,
      backgroundUrl,
      thumbnailUrl,
      editableFields
    } = req.body;

    // Load the template
    const template = await EinviteCard.findByPk(originalTemplateId);
    if (!template || template.isTemplate !== true) {
      return res.status(400).json({ success: false, message: "originalTemplateId is not a template" });
    }

    // Parse editableFields if it's a string
    let parsedFields = [];
    if (editableFields) {
      try {
        parsedFields = typeof editableFields === 'string' ? JSON.parse(editableFields) : editableFields;
      } catch (error) {
        return res.status(400).json({
          success: false,
          message: "Invalid editable fields JSON format",
        });
      }
    }

    // Create the user instance
    const instance = await EinviteCard.create({
      name: name || template.name,
      cardType: cardType || template.cardType,
      thumbnailUrl: thumbnailUrl || template.thumbnailUrl,
      backgroundUrl: backgroundUrl || template.backgroundUrl,
      editableFields: parsedFields.length > 0 ? parsedFields : template.editableFields,
      isTemplate: false,
      ownerUserId: ownerUserId,
      originalTemplateId: template.id,
      isActive: true,
    });

    return res.status(201).json({ success: true, data: instance });
  } catch (error) {
    console.error("Create instance error:", error);
    const msg = error.message?.includes("Invalid editable fields") ? error.message : "Failed to create instance";
    return res.status(400).json({ success: false, message: msg });
  }
};

exports.updateInstance = async (req, res) => {
  try {
    const { id } = req.params;
    const card = await EinviteCard.findByPk(id);
    
    if (!card) {
      // cleanup uploaded temp files if any
      if (req.files) {
        if (req.files.thumbnailUrl) try { fs.unlinkSync(req.files.thumbnailUrl[0].path); } catch {}
        if (req.files.backgroundUrl) try { fs.unlinkSync(req.files.backgroundUrl[0].path); } catch {}
      }
      return res.status(404).json({ success: false, message: "Card not found" });
    }

    // Block updates to templates
    if (card.isTemplate === true) {
      if (req.files) {
        if (req.files.thumbnailUrl) try { fs.unlinkSync(req.files.thumbnailUrl[0].path); } catch {}
        if (req.files.backgroundUrl) try { fs.unlinkSync(req.files.backgroundUrl[0].path); } catch {}
      }
      return res.status(403).json({ success: false, message: "Templates cannot be updated" });
    }

    const { name, cardType, editableFields, isActive } = req.body;

    // Validate cardType if provided
    if (cardType && !["wedding_einvite", "save_the_date", "video"].includes(cardType)) {
      if (req.files) {
        if (req.files.thumbnailUrl) try { fs.unlinkSync(req.files.thumbnailUrl[0].path); } catch {}
        if (req.files.backgroundUrl) try { fs.unlinkSync(req.files.backgroundUrl[0].path); } catch {}
      }
      return res.status(400).json({ success: false, message: "Invalid card type" });
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (cardType !== undefined) updateData.cardType = cardType;
    if (isActive !== undefined) updateData.isActive = isActive;

    // Handle file uploads (optional for instances)
    if (req.files) {
      if (req.files.thumbnailUrl) {
        if (card.thumbnailUrl) {
          const oldPath = path.join(process.cwd(), card.thumbnailUrl);
          if (fs.existsSync(oldPath)) try { fs.unlinkSync(oldPath); } catch {}
        }
        updateData.thumbnailUrl = `/uploads/einvites/${req.files.thumbnailUrl[0].filename}`;
      }
      if (req.files.backgroundUrl) {
        if (card.backgroundUrl) {
          const oldPath = path.join(process.cwd(), card.backgroundUrl);
          if (fs.existsSync(oldPath)) try { fs.unlinkSync(oldPath); } catch {}
        }
        updateData.backgroundUrl = `/uploads/einvites/${req.files.backgroundUrl[0].filename}`;
      }
    }

    // Handle editableFields
    if (editableFields !== undefined) {
      try {
        updateData.editableFields = typeof editableFields === 'string' ? JSON.parse(editableFields) : editableFields;
      } catch (error) {
        if (req.files) {
          if (req.files.thumbnailUrl) try { fs.unlinkSync(req.files.thumbnailUrl[0].path); } catch {}
          if (req.files.backgroundUrl) try { fs.unlinkSync(req.files.backgroundUrl[0].path); } catch {}
        }
        return res.status(400).json({
          success: false,
          message: "Invalid editable fields JSON format",
        });
      }
    }

    await card.update(updateData);

    return res.status(200).json({
      success: true,
      message: "Instance updated successfully",
      data: card,
    });
  } catch (error) {
    if (req.files) {
      if (req.files.thumbnailUrl) try { fs.unlinkSync(req.files.thumbnailUrl[0].path); } catch {}
      if (req.files.backgroundUrl) try { fs.unlinkSync(req.files.backgroundUrl[0].path); } catch {}
    }
    console.error("Update instance error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update instance",
    });
  }
};
exports.createCard = async (req, res) => {
  try {
    const body = req.body || {};
    const { name, cardType, editableFields } = body;

    if (!name || !cardType) {
      if (req.files) {
        if (req.files.thumbnailUrl)
          fs.unlinkSync(req.files.thumbnailUrl[0].path);
        if (req.files.backgroundUrl)
          fs.unlinkSync(req.files.backgroundUrl[0].path);
      }
      return res.status(400).json({
        success: false,
        message: "Name and card type are required",
      });
    }

    if (!req.files || !req.files.backgroundUrl) {
      if (req.files && req.files.thumbnailUrl) {
        fs.unlinkSync(req.files.thumbnailUrl[0].path);
      }
      return res.status(400).json({
        success: false,
        message: "Background image is required",
      });
    }

    if (!["wedding_einvite", "save_the_date", "video"].includes(cardType)) {
      if (req.files.thumbnailUrl) fs.unlinkSync(req.files.thumbnailUrl[0].path);
      if (req.files.backgroundUrl)
        fs.unlinkSync(req.files.backgroundUrl[0].path);
      return res.status(400).json({
        success: false,
        message: "Invalid card type",
      });
    }

    const thumbnailUrl = req.files.thumbnailUrl
      ? `/uploads/einvites/${req.files.thumbnailUrl[0].filename}`
      : null;
    const backgroundUrl = `/uploads/einvites/${req.files.backgroundUrl[0].filename}`;

    let parsedFields = [];
    if (editableFields) {
      try {
        parsedFields = JSON.parse(editableFields);
      } catch (error) {
        if (req.files.thumbnailUrl)
          fs.unlinkSync(req.files.thumbnailUrl[0].path);
        if (req.files.backgroundUrl)
          fs.unlinkSync(req.files.backgroundUrl[0].path);
        return res.status(400).json({
          success: false,
          message: "Invalid editable fields JSON format",
        });
      }
    }

    const card = await EinviteCard.create({
      name,
      cardType,
      thumbnailUrl,
      backgroundUrl,
      editableFields: parsedFields,
      isTemplate: true,
    });

    res.status(201).json({
      success: true,
      message: "Card created successfully",
      data: card,
    });
  } catch (error) {
    if (req.files) {
      if (req.files.thumbnailUrl) {
        try {
          fs.unlinkSync(req.files.thumbnailUrl[0].path);
        } catch (e) {}
      }
      if (req.files.backgroundUrl) {
        try {
          fs.unlinkSync(req.files.backgroundUrl[0].path);
        } catch (e) {}
      }
    }
    console.error("Create card error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to create card",
    });
  }
};

exports.getAllCards = async (req, res) => {
  try {
    const { cardType, isActive, page = 1, limit = 50 } = req.query;

    const where = {};
    if (cardType) {
      where.cardType = cardType;
    }
    if (isActive !== undefined) {
      where.isActive = isActive === "true";
    }

    const offset = (page - 1) * limit;

    const { count, rows } = await EinviteCard.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["created_at", "DESC"]],
    });

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const cardsWithFullUrls = rows.map((card) => {
      const cardData = card.toJSON();
      return {
        ...cardData,
        thumbnailUrl: cardData.thumbnailUrl
          ? `${baseUrl}${cardData.thumbnailUrl}`
          : null,
        backgroundUrl: `${baseUrl}${cardData.backgroundUrl}`,
      };
    });

    res.status(200).json({
      success: true,
      data: cardsWithFullUrls,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error("Get cards error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch cards",
    });
  }
};

exports.getCardById = async (req, res) => {
  try {
    const { id } = req.params;

    const card = await EinviteCard.findByPk(id);

    if (!card) {
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const cardData = card.toJSON();
    const cardWithFullUrls = {
      ...cardData,
      thumbnailUrl: cardData.thumbnailUrl
        ? `${baseUrl}${cardData.thumbnailUrl}`
        : null,
      backgroundUrl: `${baseUrl}${cardData.backgroundUrl}`,
    };

    res.status(200).json({
      success: true,
      data: cardWithFullUrls,
    });
  } catch (error) {
    console.error("Get card error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch card",
    });
  }
};

exports.updateCard = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, cardType, editableFields, isActive } = req.body;

    const card = await EinviteCard.findByPk(id);

    if (!card) {
      if (req.files) {
        if (req.files.thumbnailUrl) {
          try {
            fs.unlinkSync(req.files.thumbnailUrl[0].path);
          } catch (e) {}
        }
        if (req.files.backgroundUrl) {
          try {
            fs.unlinkSync(req.files.backgroundUrl[0].path);
          } catch (e) {}
        }
      }
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }
    if (card.isTemplate === true) { 
  return res.status(403).json({ success: false, message: "Templates cannot be updated" });
}

    if (
      cardType &&
      !["wedding_einvite", "save_the_date", "video"].includes(cardType)
    ) {
      if (req.files) {
        if (req.files.thumbnailUrl) {
          try {
            fs.unlinkSync(req.files.thumbnailUrl[0].path);
          } catch (e) {}
        }
        if (req.files.backgroundUrl) {
          try {
            fs.unlinkSync(req.files.backgroundUrl[0].path);
          } catch (e) {}
        }
      }
      return res.status(400).json({
        success: false,
        message: "Invalid card type",
      });
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (cardType !== undefined) updateData.cardType = cardType;
    if (isActive !== undefined) updateData.isActive = isActive;

    if (req.files) {
      if (req.files.thumbnailUrl) {
        if (card.thumbnailUrl) {
          const oldPath = path.join(process.cwd(), card.thumbnailUrl);
          if (fs.existsSync(oldPath)) {
            try {
              fs.unlinkSync(oldPath);
            } catch (e) {}
          }
        }
        updateData.thumbnailUrl = `/uploads/einvites/${req.files.thumbnailUrl[0].filename}`;
      }

      if (req.files.backgroundUrl) {
        const oldPath = path.join(process.cwd(), card.backgroundUrl);
        if (fs.existsSync(oldPath)) {
          try {
            fs.unlinkSync(oldPath);
          } catch (e) {}
        }
        updateData.backgroundUrl = `/uploads/einvites/${req.files.backgroundUrl[0].filename}`;
      }
    }

    if (editableFields) {
      try {
        updateData.editableFields = JSON.parse(editableFields);
      } catch (error) {
        if (req.files) {
          if (req.files.thumbnailUrl) {
            try {
              fs.unlinkSync(req.files.thumbnailUrl[0].path);
            } catch (e) {}
          }
          if (req.files.backgroundUrl) {
            try {
              fs.unlinkSync(req.files.backgroundUrl[0].path);
            } catch (e) {}
          }
        }
        return res.status(400).json({
          success: false,
          message: "Invalid editable fields JSON format",
        });
      }
    }

    await card.update(updateData);

    res.status(200).json({
      success: true,
      message: "Card updated successfully",
      data: card,
    });
  } catch (error) {
    if (req.files) {
      if (req.files.thumbnailUrl) {
        try {
          fs.unlinkSync(req.files.thumbnailUrl[0].path);
        } catch (e) {}
      }
      if (req.files.backgroundUrl) {
        try {
          fs.unlinkSync(req.files.backgroundUrl[0].path);
        } catch (e) {}
      }
    }
    console.error("Update card error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to update card",
    });
  }
};

exports.deleteCard = async (req, res) => {
  try {
    const { id } = req.params;

    const card = await EinviteCard.findByPk(id);

    if (!card) {
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }

    if (card.thumbnailUrl) {
      const thumbnailPath = path.join(process.cwd(), card.thumbnailUrl);
      if (fs.existsSync(thumbnailPath)) {
        try {
          fs.unlinkSync(thumbnailPath);
        } catch (e) {}
      }
    }

    if (card.backgroundUrl) {
      const backgroundPath = path.join(process.cwd(), card.backgroundUrl);
      if (fs.existsSync(backgroundPath)) {
        try {
          fs.unlinkSync(backgroundPath);
        } catch (e) {}
      }
    }

    await card.destroy();

    res.status(200).json({
      success: true,
      message: "Card deleted successfully",
    });
  } catch (error) {
    console.error("Delete card error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete card",
    });
  }
};

exports.getActiveCardsByType = async (req, res) => {
  try {
    const { type } = req.params;

    if (!["wedding_einvite", "save_the_date", "video"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid card type",
      });
    }

    const cards = await EinviteCard.findAll({
      where: {
        cardType: type,
        isActive: true,
      },
      order: [["created_at", "DESC"]],
    });

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const cardsWithFullUrls = cards.map((card) => {
      const cardData = card.toJSON();
      return {
        ...cardData,
        thumbnailUrl: cardData.thumbnailUrl
          ? `${baseUrl}${cardData.thumbnailUrl}`
          : null,
        backgroundUrl: `${baseUrl}${cardData.backgroundUrl}`,
      };
    });

    res.status(200).json({
      success: true,
      data: cardsWithFullUrls,
    });
  } catch (error) {
    console.error("Get active cards error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch active cards",
    });
  }
};














































// const path = require('path');
// const fs = require('fs');
// const { Einvite } = require('../models');

// // Create Einvite
// exports.createEinvite = async (req, res) => {
//     try {
//         let { name, card_type, label, default_text, x, y, font_size, color, font_family, position } = req.body;
//         let thumbnail_url = null;
//         let background_url = null;

//         if (req.files) {
//             if (req.files.thumbnail) {
//                 thumbnail_url = '/uploads/einvite/' + req.files.thumbnail[0].filename;
//             }
//             if (req.files.background) {
//                 background_url = '/uploads/einvite/' + req.files.background[0].filename;
//             }
//         }

//         const einvite = await Einvite.create({
//             name,
//             card_type,
//             label,
//             default_text,
//             x,
//             y,
//             font_size,
//             color,
//             font_family,
//             position,
//             thumbnail_url,
//             background_url
//         });

//         res.status(201).json(einvite);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Get all Einvites
// exports.getEinvites = async (req, res) => {
//     try {
//         const einvites = await Einvite.findAll();
//         res.json(einvites);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Get one Einvite
// exports.getEinvite = async (req, res) => {
//     try {
//         const einvite = await Einvite.findByPk(req.params.id);
//         if (!einvite) return res.status(404).json({ error: 'Not found' });
//         res.json(einvite);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Update Einvite
// exports.updateEinvite = async (req, res) => {
//     try {
//         const einvite = await Einvite.findByPk(req.params.id);
//         if (!einvite) return res.status(404).json({ error: 'Not found' });

//         let data = { ...req.body };

//         if (req.files) {
//             if (req.files.thumbnail) {
//                 data.thumbnail_url = '/uploads/einvite/' + req.files.thumbnail[0].filename;
//             }
//             if (req.files.background) {
//                 data.background_url = '/uploads/einvite/' + req.files.background[0].filename;
//             }
//         }

//         await einvite.update(data);
//         res.json(einvite);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };

// // Delete Einvite
// exports.deleteEinvite = async (req, res) => {
//     try {
//         const einvite = await Einvite.findByPk(req.params.id);
//         if (!einvite) return res.status(404).json({ error: 'Not found' });

//         await einvite.destroy();
//         res.json({ message: 'Deleted successfully' });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// };
