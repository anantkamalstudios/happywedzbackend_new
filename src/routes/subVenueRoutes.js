// const express = require("express");
// const router = express.Router();
// const SubVenuesController = require("../controllers/subVenuesController");
// const uploadSubvenue = require("../middleware/uploadSubvenue");

// router.get("/", SubVenuesController.list);
// router.get("/:id", SubVenuesController.getById);
// router.post(
//     "/",
//     uploadSubvenue.single("coverImage"),
//     SubVenuesController.create
// );
// router.put(
//     "/:id",
//     uploadSubvenue.single("coverImage"),
//     SubVenuesController.update
// );
// router.delete("/:id", SubVenuesController.remove);

// module.exports = router;
const express = require("express");
const router = express.Router();
const subVenueController = require("../controllers/subVenuesController");

// CRUD APIs
router.post("/", subVenueController.createSubVenue);
router.get("/", subVenueController.getAllSubVenues);
router.get("/:id", subVenueController.getSubVenueById);
router.put("/:id", subVenueController.updateSubVenue);
router.delete("/:id", subVenueController.deleteSubVenue);

module.exports = router;
