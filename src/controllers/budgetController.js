
// const Budget = require("../models/budget");

// exports.createBudget = async (req, res) => {
//   try {
//     const { userId, vendor_type_id, vendor_subcategory_id, estimated_budget, final_cost, paid_amount } = req.body;

//     const newBudget = await Budget.create({
//       userId,
//       vendor_type_id,
//       vendor_subcategory_id,
//       estimated_budget,
//       final_cost,
//       paid_amount,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Budget created successfully",
//       data: newBudget,
//     });
//   } catch (error) {
//     console.error("Error creating budget:", error);
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ✅ Get All Budgets for a User
// exports.getAllBudgets = async (req, res) => {
//   try {
//     // Get all budgets for the logged-in user, sorted by category
//     const budgets = await Budget.findAll({
//       where: { userId: req.user.id },
//       order: [['category', 'ASC'], ['id', 'DESC']],
//     });
//     // Response includes all categories for this user
//     return res.status(200).json({
//       success: true,
//       message: `Found ${budgets.length} budget entries for user`,
//       data: budgets,
//     });
//   } catch (err) {
//     console.error("Get Budgets Error:", err);
//     return res.status(500).json({ success: false, error: err.message });
//   }
// };
// exports.getBudgetsByUserId = async (req, res) => {
//   try {
//     const userId = req.params.id;
//     const budgets = await Budget.findAll({
//       where: { userId },
//       order: [['vendor_type_id', 'ASC'], ['id', 'DESC']],
//     });
//     return res.status(200).json({
//       success: true,
//       message: `Found ${budgets.length} budget entries for user ${userId}`,
//       data: budgets,
//     });
//   } catch (err) {
//     console.error("Get Budgets By UserId Error:", err);
//     return res.status(500).json({ success: false, error: err.message });
//   }
// };
// // ✅ Get Single Budget by ID
// exports.getBudgetById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const budget = await Budget.findOne({ where: { id, userId: req.user.id } });

//     if (!budget) return res.status(404).json({ success: false, message: "Budget not found" });
//     return res.status(200).json({ success: true, data: budget });
//   } catch (err) {
//     return res.status(500).json({ success: false, error: err.message });
//   }
// };

// // ✅ Update Budget
// exports.updateBudget = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const budget = await Budget.findOne({ where: { id, userId: req.user.id } });

//     if (!budget) return res.status(404).json({ success: false, message: "Budget not found" });

//     await budget.update(req.body);
//     return res.status(200).json({ success: true, message: "Budget updated", data: budget });
//   } catch (err) {
//     return res.status(500).json({ success: false, error: err.message });
//   }
// };

// // ✅ Delete Budget
// exports.deleteBudget = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const budget = await Budget.findOne({ where: { id, userId: req.user.id } });

//     if (!budget) return res.status(404).json({ success: false, message: "Budget not found" });

//     await budget.destroy();
//     return res.status(200).json({ success: true, message: "Budget deleted successfully" });
//   } catch (err) {
//     return res.status(500).json({ success: false, error: err.message });
//   }
// };

// // ✅ Summary API for Graph and Totals
// exports.getBudgetSummary = async (req, res) => {
//   try {
//     const budgets = await Budget.findAll({ where: { userId: req.user.id } });

//     if (!budgets.length) return res.status(200).json({ success: true, summary: {}, total: 0 });

//     // Group by main category (vendor_type_id)
//     const summary = {};
//     let totalEstimated = 0;
//     let totalFinal = 0;
//     let totalPaid = 0;

//     budgets.forEach((b) => {
//       const cat = b.vendor_type_id;
//       if (!summary[cat]) {
//         summary[cat] = {
//           category: cat,
//           total_estimated: 0,
//           total_final: 0,
//           total_paid: 0,
//         };
//       }
//       summary[cat].total_estimated += b.estimated_budget || 0;
//       summary[cat].total_final += b.final_cost || 0;
//       summary[cat].total_paid += b.paid_amount || 0;

//       totalEstimated += b.estimated_budget || 0;
//       totalFinal += b.final_cost || 0;
//       totalPaid += b.paid_amount || 0;
//     });

//     return res.status(200).json({
//       success: true,
//       summary,
//       totals: {
//         totalEstimated,
//         totalFinal,
//         totalPaid,
//       },
//     });
//   } catch (err) {
//     console.error("Summary Error:", err);
//     return res.status(500).json({ success: false, error: err.message });
//   }
// };
const db = require("../models");
const { Budget, VendorType } = db;

// ✅ Create Budget
exports.createBudget = async (req, res) => {
  try {
    const { userId, vendor_type_id, vendor_subcategory_id, estimated_budget, final_cost, paid_amount } = req.body;

    const newBudget = await Budget.create({
      userId,
      vendor_type_id,
      vendor_subcategory_id,
      estimated_budget,
      final_cost,
      paid_amount,
    });

    return res.status(201).json({
      success: true,
      message: "Budget created successfully",
      data: newBudget,
    });
  } catch (error) {
    console.error("Error creating budget:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ✅ Get all Budgets (for logged-in user)
exports.getAllBudgets = async (req, res) => {
  try {
    const budgets = await Budget.findAll({
      where: { userId: req.user.id },
      include: [{ model: VendorType, as: "vendorType", attributes: ["id", "name"] }],
      order: [["vendor_type_id", "ASC"], ["id", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: budgets,
    });
  } catch (err) {
    console.error("Get Budgets Error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ Get Budgets by User ID (for admin or testing)
// exports.getBudgetsByUserId = async (req, res) => {
//   try {
//     const userId = req.params.id;
//     const budgets = await Budget.findAll({
//       where: { userId },
//       include: [{ model: VendorType, as: "vendorType", attributes: ["id", "name"] }],
//       order: [["vendor_type_id", "ASC"], ["id", "DESC"]],
//     });

//     return res.status(200).json({
//       success: true,
//       data: budgets,
//     });
//   } catch (err) {
//     console.error("Get Budgets By UserId Error:", err);
//     return res.status(500).json({ success: false, error: err.message });
//   }
// };
// ✅ Get all Budgets for a specific user (all categories they added)
exports.getBudgetsByUserId = async (req, res) => {
  try {
    const userId = req.params.id;

    const budgets = await Budget.findAll({
      where: { userId },
      include: [
        {
          model: VendorType,
          as: "vendorType",
          attributes: ["id", "name"],
        },
      ],
      order: [["vendor_type_id", "ASC"]],
    });

    if (!budgets.length) {
      return res.status(404).json({
        success: false,
        message: "No budgets found for this user",
      });
    }

    return res.status(200).json({
      success: true,
      message: `Found ${budgets.length} categories for user ${userId}`,
      data: budgets,
    });
  } catch (err) {
    console.error("Get Budgets by User Error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ Get Single Budget by ID
exports.getBudgetById = async (req, res) => {
  try {
    const { id } = req.params;
    const budget = await Budget.findOne({
      where: { id, userId: req.user.id },
      include: [{ model: VendorType, as: "vendorType", attributes: ["id", "name"] }],
    });

    if (!budget)
      return res.status(404).json({ success: false, message: "Budget not found" });

    return res.status(200).json({ success: true, data: budget });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ Update Budget
// exports.updateBudget = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const budget = await Budget.findOne({ where: { id, userId: req.user.id } });

//     if (!budget)
//       return res.status(404).json({ success: false, message: "Budget not found" });

//     await budget.update(req.body);
//     return res.status(200).json({ success: true, message: "Budget updated", data: budget });
//   } catch (err) {
//     return res.status(500).json({ success: false, error: err.message });
//   }
// };
// ✅ Update Budget by ID
exports.updateBudget = async (req, res) => {
  try {
    const id = req.params.id;
    const { vendor_type_id, estimated_budget, final_cost, paid_amount } = req.body;

    // find budget first
    const budget = await Budget.findByPk(id);

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: "Budget not found",
      });
    }

    // update values
    budget.vendor_type_id = vendor_type_id || budget.vendor_type_id;
    budget.estimated_budget = estimated_budget || budget.estimated_budget;
    budget.final_cost = final_cost || budget.final_cost;
    budget.paid_amount = paid_amount || budget.paid_amount;

    await budget.save();

    return res.status(200).json({
      success: true,
      message: "Budget updated successfully",
      data: budget,
    });
  } catch (err) {
    console.error("Update Budget Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ Delete Budget
exports.deleteBudget = async (req, res) => {
  try {
    const { id } = req.params;
    const budget = await Budget.findOne({ where: { id, userId: req.user.id } });

    if (!budget)
      return res.status(404).json({ success: false, message: "Budget not found" });

    await budget.destroy();
    return res.status(200).json({ success: true, message: "Budget deleted successfully" });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ Summary API (for Pie Chart + Totals)
exports.getBudgetSummary = async (req, res) => {
  try {
    const budgets = await Budget.findAll({
      where: { userId: req.user.id },
      include: [{ model: VendorType, as: "vendorType", attributes: ["id", "name"] }],
    });

    if (!budgets.length) {
      return res.status(200).json({
        success: true,
        summary: [],
        totals: { totalEstimated: 0, totalFinal: 0, totalPaid: 0 },
      });
    }

    const grouped = {};
    let totalEstimated = 0;
    let totalFinal = 0;
    let totalPaid = 0;

    budgets.forEach((b) => {
      const catName = b.vendorType?.name || "Unknown";
      if (!grouped[catName]) {
        grouped[catName] = { category: catName, estimated: 0, final: 0, paid: 0 };
      }
      grouped[catName].estimated += b.estimated_budget || 0;
      grouped[catName].final += b.final_cost || 0;
      grouped[catName].paid += b.paid_amount || 0;

      totalEstimated += b.estimated_budget || 0;
      totalFinal += b.final_cost || 0;
      totalPaid += b.paid_amount || 0;
    });

    const summary = Object.values(grouped);

    return res.status(200).json({
      success: true,
      summary,
      totals: { totalEstimated, totalFinal, totalPaid },
    });
  } catch (err) {
    console.error("Summary Error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};
