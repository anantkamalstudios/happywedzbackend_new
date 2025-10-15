// // Admin user creation
// const express = require("express");
// const router = express.Router();
// const rbacController = require("../controllers/rbacController");

// router.post("/roles", rbacController.createRole);
// router.get("/roles", rbacController.getRoles);
// router.put("/roles/:id", rbacController.updateRole);
// router.delete("/roles/:id", rbacController.deleteRole);

// router.post("/permissions", rbacController.createPermission);
// router.get("/permissions", rbacController.getPermissions);
// router.put("/permissions/:id", rbacController.updatePermission);
// router.delete("/permissions/:id", rbacController.deletePermission);

// router.post("/role-permissions", rbacController.assignPermissionToRole);

// router.post("/admin-user", rbacController.createAdminUser);
// router.post("/admin-user/login", rbacController.loginAdminUser);
// router.get("/admin-user", rbacController.getAllAdminUsers);
// router.delete("/admin-user/:id", rbacController.deleteAdminUser);

// module.exports = router;
// Admin user creation
// Admin user creation
const express = require("express");
const router = express.Router();
const rbacController = require("../controllers/rbacController");

router.post("/roles", rbacController.createRole);
router.get("/roles", rbacController.getRoles);
router.put("/roles/:id", rbacController.updateRole);
router.delete("/roles/:id", rbacController.deleteRole);

router.post("/permissions", rbacController.createPermission);
router.get("/permissions", rbacController.getPermissions);
router.put("/permissions/:id", rbacController.updatePermission);
router.delete("/permissions/:id", rbacController.deletePermission);

router.post("/role-permissions", rbacController.assignPermissionToRole);

router.post("/admin-user", rbacController.createAdminUser);

// Admin login
router.post("/admin-login", rbacController.adminLogin);

// Admin users
router.get("/admin-users", rbacController.getAdminUsers);
router.get("/admin-users/:id", rbacController.getAdminUserById);
router.get(
  "/admin-users/:id/permissions",
  rbacController.getAdminUserPermissions
);

module.exports = router;