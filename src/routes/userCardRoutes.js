// const express = require("express");
// const router = express.Router();
// const userCardController = require("../controllers/userCardController");

// router.post("/user-cards", userCardController.createUserCard);
// router.get("/user-cards", userCardController.getUserCards);
// router.get("/user-cards/:id", userCardController.getUserCardById);
// router.get("/user-cards/share/:shareUrl", userCardController.getCardByShareUrl);
// router.put("/user-cards/:id", userCardController.updateUserCard);
// router.delete("/user-cards/:id", userCardController.deleteUserCard);
// router.post(
//   "/user-cards/:id/download",
//   userCardController.incrementDownloadCount
// );

// // module.exports = router;
// const express = require("express");
// const router = express.Router();
// const userCardController = require("../controllers/userCardController");

// // CRUD routes
// router.post("/user-cards", userCardController.createUserCard);
// router.get("/", userCardController.getUserCards);
// router.get("/:id", userCardController.getUserCardById);
// router.put("/:id", userCardController.updateUserCard);
// router.delete("/:id", userCardController.deleteUserCard);

// // Extra routes
// router.patch("/:id/download", userCardController.incrementDownloadCount);

// module.exports = router;















const express = require("express");
const router = express.Router();
const userCardController = require("../controllers/userCardController");

router.post("/", userCardController.createUserCard);
router.get("/", userCardController.getUserCards);
router.get("/:id", userCardController.getUserCardById);
router.put("/:id", userCardController.updateUserCard);
router.delete("/:id", userCardController.deleteUserCard);
router.patch("/:id/download", userCardController.incrementDownloadCount);

module.exports = router;

