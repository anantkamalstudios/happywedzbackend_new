const express = require("express");
const router = express.Router();
const expenseController = require("../controllers/expenseController");
const auth = require('../middleware/authenticate');// ✅ JWT middleware

// All routes protected
router.post("/expense", auth, expenseController.createExpense);
router.put("/expense/:id", auth, expenseController.updateExpense);
router.delete("/expense/:id", auth, expenseController.deleteExpense);

router.get("/expenses/summary", auth, expenseController.getSummary);
router.get("/expenses/chart", auth, expenseController.getChartData);

module.exports = router;
