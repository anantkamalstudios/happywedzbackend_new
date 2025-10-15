// Get all checklists for a particular userId (admin or self)


const { NewChecklist, VendorSubCategory ,User } = require("../models");
const jwt = require("jsonwebtoken");

function calculateDaysBetween(startDate, weddingDate) {
  const diff = Math.ceil((new Date(weddingDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
  return diff;
}

exports.createChecklist = async (req, res) => {
  try {
    const userId = req.user.id;
    const { tasks, vendor_subcategory_id, text } = req.body;

    // Try to get wedding_date from user if not provided
    let wedding_date = req.body.wedding_date;
    const user = await User.findOne({ where: { id: userId } });

    if (!wedding_date && user && user.wedding_date) {
      wedding_date = user.wedding_date;
    }

    if (!wedding_date) {
      return res.status(400).json({
        success: false,
        error: "Wedding date is required (provide manually or set in user profile)",
      });
    }

    const start_date = new Date();
    const weddingDateObj = new Date(wedding_date);
    const days_left = Math.ceil((weddingDateObj - start_date) / (1000 * 60 * 60 * 24));

    // Block creation if less than 8 days left
    if (days_left < 8) {
      return res.status(400).json({
        success: false,
        error: "You cannot add checklist. Wedding is too near (less than 8 days left).",
      });
    }

    // Assign timePeriod label
    let timePeriod = "Too Late";
    if (days_left >= 30) timePeriod = "Monthly Planning";
    else if (days_left >= 15) timePeriod = "Fortnight Planning";
    else if (days_left >= 8) timePeriod = "Weekly Planning";

    const checklist = await NewChecklist.create({
      userId: userId,
      vendor_subcategory_id,
      text,
      start_date,
      wedding_date,
      days_left,
      timePeriod,
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: `Checklist created successfully. ${days_left} days left for wedding.`,
      data: checklist,
    });
  } catch (err) {
    console.error("Checklist creation error:", err);
    return res.status(500).json({
      success: false,
      error: "Server error: " + err.message,
    });
  }
};

// Get all checklist for logged-in user
exports.getChecklist = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id;

    const checklists = await NewChecklist.findAll({
      where: { userId },
      include: [{ model: VendorSubCategory, as: "subcategory" }],
      order: [["id", "ASC"]],
    });

    const today = new Date();
    const message = checklists.length
      ? `Your wedding is in ${Math.max(
          0,
          calculateDaysBetween(today, checklists[0].weddingDate || today)
        )} days to go!`
      : "No checklists found.";

    res.json({ success: true, message, data: checklists });
  } catch (error) {
    console.error("Get checklist error:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};
exports.getUserChecklists = async (req, res) => {
  try {
    const { userId } = req.params;
    const checklists = await NewChecklist.findAll({
      where: { userId },
      include: [{ model: VendorSubCategory, as: "subcategory" }],
      order: [["id", "ASC"]],
    });
    res.json({ success: true, data: checklists });
  } catch (error) {
    console.error("Get user checklists error:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};
// Get a single checklist by id for the logged-in user
exports.getChecklistById = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const checklist = await NewChecklist.findOne({
      where: { id, userId },
      include: [{ model: VendorSubCategory, as: "subcategory" }],
    });
    if (!checklist) {
      return res.status(404).json({ success: false, message: "Checklist not found" });
    }
    res.json({ success: true, data: checklist });
  } catch (error) {
    console.error("Get checklist by id error:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};


// Update checklist (mark complete or revert)
exports.updateChecklist = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const checklist = await NewChecklist.findByPk(id);
    if (!checklist) return res.status(404).json({ message: "Checklist not found" });

    checklist.status = status;
    await checklist.save();

    res.json({ success: true, message: "Checklist updated successfully", data: checklist });
  } catch (error) {
    console.error("Update checklist error:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};

// Delete checklist
exports.deleteChecklist = async (req, res) => {
  try {
    const { id } = req.params;
    await NewChecklist.destroy({ where: { id } });
    res.json({ success: true, message: "Checklist deleted successfully" });
  } catch (error) {
    console.error("Delete checklist error:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};
