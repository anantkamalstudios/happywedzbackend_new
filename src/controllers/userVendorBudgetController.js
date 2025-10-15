const db = require("../models");
const { UserVendorBudget, VendorType, VendorSubCategory } = db;

// ✅ Create a budget item
exports.createBudgetItem = async (req, res) => {
  try {
    const userId = req.user.id; 
    const { vendor_type_id, vendor_subcategory_id, estimated_budget, final_cost, paid_amount } = req.body;

    const newItem = await UserVendorBudget.create({
      userId,
      vendor_type_id,
      vendor_subcategory_id,
      estimated_budget,
      final_cost,
      paid_amount,
    });

    res.status(201).json(newItem);
  } catch (err) {
    console.error("Error creating budget item:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get budgets for logged-in user
exports.getMyBudgets = async (req, res) => {
  try {
    const userId = req.userId;

    const budgets = await UserVendorBudget.findAll({
      where: { userId },
      include: [
        { model: VendorType, as: "vendorType", attributes: ["id", "name"] },
        { model: VendorSubCategory, as: "vendorSubCategory", attributes: ["id", "name"] },
      ],
    });

    res.json(budgets);
  } catch (err) {
    console.error("Error fetching budgets:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get budgets by userId (for admin)
exports.getBudgetsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const budgets = await UserVendorBudget.findAll({
      where: { userId },
      include: [
        { model: VendorType, as: "vendorType", attributes: ["id", "name"] },
        { model: VendorSubCategory, as: "vendorSubCategory", attributes: ["id", "name"] },
      ],
    });

    if (!budgets.length) {
      return res.status(404).json({ message: "No budgets found for this user" });
    }

    res.json(budgets);
  } catch (err) {
    console.error("Error fetching budgets by userId:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Update budget item
exports.updateBudgetItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await UserVendorBudget.findByPk(id);
    if (!item) return res.status(404).json({ error: "Budget item not found" });

    await item.update(req.body);
    res.json(item);
  } catch (err) {
    console.error("Error updating budget item:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Delete budget item
exports.deleteBudgetItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await UserVendorBudget.findByPk(id);
    if (!item) return res.status(404).json({ error: "Budget item not found" });

    await item.destroy();
    res.json({ message: "Budget item deleted successfully" });
  } catch (err) {
    console.error("Error deleting budget item:", err);
    res.status(500).json({ error: err.message });
  }
};
