// const express = require("express");
// const router = express.Router();
// const budgetController = require("../controllers/userVendorBudgetController");
// // const auth = require("../middleware/auth");
// const authenticate = require("../middleware/authenticate");

// router.post("/budget-item", authenticate, budgetController.createBudgetItem);
// router.put("/budget-item/:id", authenticate, budgetController.updateBudgetItem);

// // User self budgets
// router.get("/budget", authenticate, budgetController.getMyBudgets);

// // Admin fetch budgets by userId
// router.get("/budget/:userId", authenticate, budgetController.getBudgetsByUserId);

// // CRUD

// router.delete("/budget-item/:id", authenticate, budgetController.deleteBudgetItem);

// module.exports = router;


const express = require("express");
const router = express.Router();
const budgetController = require("../controllers/userVendorBudgetController");
const authenticate = require("../middleware/authenticate");

// ✅ Routes for logged-in users
router.get("/budget", authenticate(), budgetController.getMyBudgets);
router.post("/budget-item", budgetController.createBudgetItem);
router.put("/budget-item/:id", authenticate(), budgetController.updateBudgetItem);
router.delete("/budget-item/:id", authenticate(), budgetController.deleteBudgetItem);

// ✅ Admin route to get budgets by userId
router.get("/budget/:userId", authenticate(['admin']), budgetController.getBudgetsByUserId);

module.exports = router;
