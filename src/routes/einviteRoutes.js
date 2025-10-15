










// const express = require("express");
// const router = express.Router();
// const einviteController = require("../controllers/einviteController");
// const upload = require("../middleware/createEinviteUpload");

// router.post(
//   "/cards",
//   upload.fields([
//     { name: "thumbnailUrl", maxCount: 1 },
//     { name: "backgroundUrl", maxCount: 1 },
//   ]),
//   einviteController.createCard
// );

// router.get("/cards", einviteController.getAllCards);
// router.get("/cards/:id", einviteController.getCardById);

// router.put(
//   "/cards/:id",
//   upload.fields([
//     { name: "thumbnailUrl", maxCount: 1 },
//     { name: "backgroundUrl", maxCount: 1 },
//   ]),
//   einviteController.updateCard
// );

// router.delete("/cards/:id", einviteController.deleteCard);
// router.get("/cards/type/:type", einviteController.getActiveCardsByType);

// module.exports = router;










const express = require("express");
const router = express.Router();
const einviteController = require("../controllers/einviteController");
const upload = require("../middleware/createEinviteUpload");

// Admin (or internal) – create a TEMPLATE (multipart upload)
router.post(
  "/cards",
  upload.fields([
    { name: "thumbnailUrl", maxCount: 1 },
    { name: "backgroundUrl", maxCount: 1 },
  ]),
  einviteController.createCard // creates isTemplate=true by default
);

// Public browsing
router.get("/cards", einviteController.getAllCards);
router.get("/cards/:id", einviteController.getCardById);

// USER FLOW: create an INSTANCE by cloning a TEMPLATE (no file required)
router.post(
  "/cards/instances",
  einviteController.createInstanceFromTemplate
);

// USER FLOW: update only an INSTANCE (optionally allow file upload)
router.put(
  "/cards/:id/instance",
  upload.fields([
    { name: "thumbnailUrl", maxCount: 1 },
    { name: "backgroundUrl", maxCount: 1 },
  ]),
  einviteController.updateInstance
);

// Optional: keep template update for admins only (guard inside controller)
router.put(
  "/cards/:id",
  upload.fields([
    { name: "thumbnailUrl", maxCount: 1 },
    { name: "backgroundUrl", maxCount: 1 },
  ]),
  einviteController.updateCard // should block if isTemplate=true and not admin
);

router.delete("/cards/:id", einviteController.deleteCard);
router.get("/cards/type/:type", einviteController.getActiveCardsByType);

module.exports = router;











