
// const express = require("express");
// const router = express.Router();
// const NavbarController = require("../controllers/navbarController");

// // --- Navbar routes ---
// router.post("/", NavbarController.createNavbar);       // Create Navbar
// router.get("/", NavbarController.getNavbar);           // Get all Navbars
// router.get("/:id", NavbarController.getNavbarById);    // Get Navbar by ID
// router.put("/:id", NavbarController.updateNavbar);     // Update Navbar
// router.delete("/:id", NavbarController.deleteNavbar);  // Soft delete Navbar

// module.exports = router;
const express = require("express");
const router = express.Router();
const NavbarController = require("../controllers/navbarController");

// CRUD Routes
router.post("/", NavbarController.createNavbar);       // Create
router.get("/", NavbarController.getNavbar);           // Get all
router.get("/:id", NavbarController.getNavbarById);    // Get by ID
router.put("/:id", NavbarController.updateNavbar);     // Update
router.delete("/:id", NavbarController.deleteNavbar);  // Soft delete

module.exports = router;
