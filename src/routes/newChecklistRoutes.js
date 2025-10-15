const express = require("express");
const router = express.Router();
const checklistController = require("../controllers/newChecklistController");
const authenticate = require("../middleware/authenticate");

// All routes protected by JWT
router.post("/create", authenticate(), checklistController.createChecklist);
router.get("/my", authenticate(), checklistController.getChecklist);
router.get('/newChecklist/user/:userId', authenticate(), checklistController.getUserChecklists);
router.put("/update/:id", authenticate(), checklistController.updateChecklist);
router.delete("/delete/:id", authenticate(), checklistController.deleteChecklist);

module.exports = router;
