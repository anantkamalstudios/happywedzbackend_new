
// const express = require("express");
// const router = express.Router();
// const authenticate = require("../middleware/authenticate");
// const budgetController = require("../controllers/budgetController");

// // All routes protected by token
// router.post("/", authenticate(), budgetController.createBudget);
// // Returns all budget entries for the logged-in user (all categories)
// router.get("/", authenticate(), budgetController.getAllBudgets);
// router.get("/user/:id", budgetController.getBudgetsByUserId);
// router.get("/:id", authenticate(), budgetController.getBudgetById);
// router.put("/:id", authenticate(), budgetController.updateBudget);
// router.delete("/:id", authenticate(), budgetController.deleteBudget);
// router.get("/summary/all", authenticate(), budgetController.getBudgetSummary);

// module.exports = router;
const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authenticate");
const budgetController = require("../controllers/budgetController");

// All routes protected by token
router.post("/", authenticate(), budgetController.createBudget);
router.get("/", authenticate(), budgetController.getAllBudgets);
router.get("/user/:id", budgetController.getBudgetsByUserId);
router.get("/:id", authenticate(), budgetController.getBudgetById);
router.put("/:id", authenticate(), budgetController.updateBudget);
router.delete("/:id", authenticate(), budgetController.deleteBudget);
router.get("/summary/all", authenticate(), budgetController.getBudgetSummary);

module.exports = router;
