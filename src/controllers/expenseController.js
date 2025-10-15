const { Expense } = require("../models");

// Create Expense
exports.createExpense = async (req, res) => {
  try {
    const { categoryId, subcategoryId, estimatedBudget, finalCost, paid } = req.body;
    const expense = await Expense.create({
      userId: req.user.id, // ✅ from token
      categoryId,
      subcategoryId,
      estimatedBudget,
      finalCost,
      paid,
    });
    res.json(expense);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Expense
exports.updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const expense = await Expense.findOne({ where: { id, userId: req.user.id } });
    if (!expense) return res.status(404).json({ error: "Expense not found" });

    await expense.update(req.body);
    res.json(expense);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete Expense
exports.deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const expense = await Expense.findOne({ where: { id, userId: req.user.id } });
    if (!expense) return res.status(404).json({ error: "Expense not found" });

    await expense.destroy();
    res.json({ message: "Expense deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Summary API
exports.getSummary = async (req, res) => {
  try {
    const expenses = await Expense.findAll({ where: { userId: req.user.id } });

    const totalEstimated = expenses.reduce((sum, e) => sum + e.estimatedBudget, 0);
    const totalFinal = expenses.reduce((sum, e) => sum + e.finalCost, 0);
    const totalPaid = expenses.reduce((sum, e) => sum + e.paid, 0);

    res.json({
      userId: req.user.id,
      totalEstimated,
      totalFinal,
      totalPaid,
      remaining: totalFinal - totalPaid,
      details: expenses,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Chart API
exports.getChartData = async (req, res) => {
  try {
    const expenses = await Expense.findAll({ where: { userId: req.user.id } });

    const chartData = {};
    expenses.forEach((e) => {
      if (!chartData[e.categoryId]) {
        chartData[e.categoryId] = { estimatedBudget: 0, finalCost: 0, paid: 0 };
      }
      chartData[e.categoryId].estimatedBudget += e.estimatedBudget;
      chartData[e.categoryId].finalCost += e.finalCost;
      chartData[e.categoryId].paid += e.paid;
    });

    res.json({
      userId: req.user.id,
      chart: chartData,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
