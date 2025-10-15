
// // module.exports = router;
// const express = require("express");
// const router = express.Router();
// const checklistController = require("../controllers/checklistController");
// const authMiddleware = require("../middleware/authenticate"); // JWT token middleware

// // Create new task
// router.post("/", authMiddleware, checklistController.createTask);

// // Get all tasks (filter by status, vendor_type_id, time_period)
// router.get("/", authMiddleware, checklistController.getTasks);

// // Toggle status
// router.put("/:id", authMiddleware, checklistController.updateStatus);

// // Delete task
// router.delete("/:id", authMiddleware, checklistController.deleteTask);

// module.exports = router;



const express = require("express");
const router = express.Router();
const checklistController = require("../controllers/checklistController");
const authMiddleware = require("../middleware/authenticate"); // Your JWT or other auth middleware

// Ensure your main app uses JSON parser middleware:
// app.use(express.json());

// Create new task
router.post("/", authMiddleware, checklistController.createTask);

// Get all tasks (filter by status, category, period)
router.get("/", authMiddleware, checklistController.getTasks);
// Get task by ID
router.get("/:id", authMiddleware, checklistController.getTaskById);

// Toggle task status by ID
router.put("/:id", authMiddleware, checklistController.updateStatus);

// Delete task by ID
router.delete("/:id", authMiddleware, checklistController.deleteTask);

module.exports = router;
