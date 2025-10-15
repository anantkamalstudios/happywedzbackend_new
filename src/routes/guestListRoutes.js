// const express = require("express");
// const router = express.Router();
// const guestListController = require("../controllers/guestListController");
// const authenticate = require("../middleware/authenticate");

// router.post("/", authenticate(), guestListController.addGuest);
// router.get("/", authenticate(), guestListController.getGuests);
// router.get("/:id", authenticate(), guestListController.getGuestById);
// router.get("/user/:userId", guestController.getGuestsByUserId);

// router.put("/:id", authenticate(), guestListController.updateGuest);
// router.delete("/:id", authenticate(['admin']), guestListController.deleteGuest); // example: only admin can delete

// module.exports = router;

const express = require("express");
const router = express.Router();
const guestListController = require("../controllers/guestListController");
const authenticate = require("../middleware/authenticate");

// ➕ Add Guest
router.post("/", authenticate(), guestListController.addGuest);

// 📋 Get all guests
router.get("/", authenticate(), guestListController.getGuests);

// 👥 Get guests by userId (⚠️ must come BEFORE :id route)
router.get("/user/:userId", authenticate(), guestListController.getGuestsByUserId);

// 🔍 Get single guest by id
router.get("/:id", authenticate(), guestListController.getGuestById);

// ✏️ Update guest
router.put("/:id", authenticate(), guestListController.updateGuest);

// ❌ Delete guest (only admin allowed here)
router.delete("/:id", authenticate(["admin"]), guestListController.deleteGuest);

module.exports = router;









// const express = require('express');
// const router = express.Router();
// const guestListController = require('../controllers/guestListController');
// const authenticate = require('../middleware/authenticate'); // JWT Middleware

// router.post('/', authenticate, guestListController.addGuest);
// router.get('/', authenticate, guestListController.getGuests);
// router.get('/:id', authenticate, guestListController.getGuestById);
// router.put('/:id', authenticate, guestListController.updateGuest);
// router.delete('/:id', authenticate, guestListController.deleteGuest);

// module.exports = router;

