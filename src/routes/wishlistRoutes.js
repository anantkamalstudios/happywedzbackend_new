const express = require("express");
const router = express.Router();
const wishlistController = require("../controllers/wishlistController");
const authenticate = require("../middleware/authenticate");

// ✅ Call authenticate() because it's a function that returns middleware
router.post("/toggle", authenticate(), wishlistController.toggleWishlist);
router.get("/", authenticate(), wishlistController.getWishlist);
router.get("/:id", authenticate(), wishlistController.getWishlistById);

// Update wishlist item
router.put("/:id", authenticate(), wishlistController.updateWishlist);

// Delete wishlist item
router.delete("/:id", authenticate(), wishlistController.deleteWishlist);
module.exports = router;






// const express = require("express");
// const router = express.Router();
// const wishlistController = require("../controllers/wishlistController");
// const authenticate = require("../middleware/authenticate");

// // ✅ Call authenticate() because it's a function that returns middleware
// router.post("/toggle", authenticate(), wishlistController.toggleWishlist);
// router.get("/", authenticate(), wishlistController.getWishlist);

// module.exports = router;

