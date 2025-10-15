
const { Role, Permission, RolePermission, AdminUser } = require("../models");

 const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "happywedz_secret_key";


module.exports = { 
 async adminLogin(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res
          .status(400)
          .json({ error: "Email and password are required" });
      }

      const admin = await AdminUser.findOne({ where: { email } });
      if (!admin) return res.status(400).json({ error: "Invalid credentials" });

      const storedPassword = admin.password || "";
      let isValid = false;
      // If hashed with bcrypt, compare; otherwise fallback to plaintext compare
      if (storedPassword.startsWith("$2")) {
        isValid = await bcrypt.compare(password, storedPassword);
      } else {
        isValid = password === storedPassword;
      }

      if (!isValid)
        return res.status(400).json({ error: "Invalid credentials" });

      // Load role and permissions
      let role = null;
      let permissions = [];
      if (admin.role_id) {
        role = await Role.findByPk(admin.role_id);
        const rolePerms = await RolePermission.findAll({
          where: { role_id: admin.role_id },
        });
        const permissionIds = rolePerms.map((rp) => rp.permission_id);
        if (permissionIds.length > 0) {
          const perms = await Permission.findAll({
            where: { id: permissionIds },
          });
          permissions = perms.map((p) => p.key);
        }
      }

      const tokenPayload = {
        id: admin.id,
        email: admin.email,
        role_id: admin.role_id,
      };
      const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: "2h" });

      const { password: _omit, ...adminSafe } = admin.toJSON();

      return res.json({
        message: "Login successful",
        token,
        admin: adminSafe,
        role: role ? { id: role.id, name: role.name } : null,
        permissions,
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },
  
  async createAdminUser(req, res) {
    try {
      const { name, mobile, email, password, role_id } = req.body;
      const { User } = require("../models");
      const user = await AdminUser.create({
        name,
        mobile,
        email,
        password,
        role_id,
      });
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
// async getAllAdminUsers(req, res) {
//     try {
//       const users = await AdminUser.findAll({
//         include: [{ model: Role, as: "Roles", attributes: ["id", "name"] }],
//         order: [["id", "DESC"]],
//       });

//       res.json({ success: true, data: users });
//     } catch (err) {
//       res.status(500).json({ success: false, error: err.message });
//     }
//   },

 async getAdminUsers(req, res) {
    try {
      const admins = await AdminUser.findAll(); 
      const safe = admins.map((a) => {
        const { password: _omit, ...rest } = a.toJSON();
        return rest;
      });
      return res.json(safe);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },

  async getAdminUserById(req, res) {
    try {
      const { id } = req.params;
      const admin = await AdminUser.findByPk(id);
      if (!admin)
        return res.status(404).json({ error: "Admin user not found" });

      let role = null;
      let permissions = [];
      if (admin.role_id) {
        role = await Role.findByPk(admin.role_id);
        const rolePerms = await RolePermission.findAll({
          where: { role_id: admin.role_id },
        });
        const permissionIds = rolePerms.map((rp) => rp.permission_id);
        if (permissionIds.length > 0) {
          const perms = await Permission.findAll({
            where: { id: permissionIds },
          });
          permissions = perms.map((p) => p.key);
        }
      }

      const { password: _omit, ...adminSafe } = admin.toJSON();
      return res.json({
        admin: adminSafe,
        role: role ? { id: role.id, name: role.name } : null,
        permissions,
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },

  async getAdminUserPermissions(req, res) {
    try {
      const { id } = req.params; 
      const admin = await AdminUser.findByPk(id);
      if (!admin)
        return res.status(404).json({ error: "Admin user not found" });

      let role = null;
      let permissions = [];
      if (admin.role_id) {
        role = await Role.findByPk(admin.role_id);
        const rolePerms = await RolePermission.findAll({
          where: { role_id: admin.role_id },
        });
        const permissionIds = rolePerms.map((rp) => rp.permission_id);
        if (permissionIds.length > 0) {
          const perms = await Permission.findAll({
            where: { id: permissionIds },
          });
          permissions = perms.map((p) => p.key);
        }
      }

      return res.json({
        role: role ? { id: role.id, name: role.name } : null,
        permissions,
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },
async deleteAdminUser(req, res) {
    try {
      const { id } = req.params;

      const user = await AdminUser.findByPk(id);
      if (!user) {
        return res.status(404).json({ success: false, error: "Admin user not found" });
      }

      await user.destroy();
      res.json({ success: true, message: "Admin user deleted successfully" });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  // ------------------ ROLES ------------------ //
async createRole(req, res) {
    try {
      const { name } = req.body;
      const role = await Role.create({ name });
      res.status(201).json(role);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

async getRoles(req, res) {
    try {
      const roles = await Role.findAll();
      res.json(roles);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

async updateRole(req, res) {
    try {
      const { id } = req.params;
      const { name } = req.body;
      const role = await Role.findByPk(id);
      if (!role) return res.status(404).json({ error: "Role not found" });
      role.name = name;
      await role.save();
      res.json(role);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

async deleteRole(req, res) {
    try {
      const { id } = req.params;
      const role = await Role.findByPk(id);
      if (!role) return res.status(404).json({ error: "Role not found" });
      await role.destroy();
      res.json({ message: "Role deleted" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  // ------------------ PERMISSIONS ------------------ //
async createPermission(req, res) {
    try {
      const { key } = req.body;

      if (!key || (Array.isArray(key) && key.length === 0)) {
        return res.status(400).json({ error: "Key(s) required" });
      }

      const keys = Array.isArray(key) ? key : [key];
      const results = [];

      for (const k of keys) {
        const trimmedKey = String(k).trim();

        if (!trimmedKey || trimmedKey.length > 100) {
          results.push({ key: k, status: "skipped", reason: "Invalid key" });
          continue;
        }

        const exists = await Permission.findOne({ where: { key: trimmedKey } });
        if (exists) {
          results.push({ key: trimmedKey, status: "skipped", reason: "Already exists" });
          continue;
        }

        const newPermission = await Permission.create({ key: trimmedKey });
        results.push({ key: newPermission.key, status: "created" });
      }

      res.status(201).json(results);
    } catch (err) {
      console.error("Create Permission Error:", err);
      res.status(500).json({ error: "Server error: " + err.message });
    }
  },

async getPermissions(req, res) {
    try {
      const permissions = await Permission.findAll();
      res.json(permissions);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

async updatePermission(req, res) {
    try {
      const { id } = req.params;
      const { key } = req.body;
      const permission = await Permission.findByPk(id);
      if (!permission)
        return res.status(404).json({ error: "Permission not found" });
      permission.key = key;
      await permission.save();
      res.json(permission);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

async deletePermission(req, res) {
    try {
      const { id } = req.params;
      const permission = await Permission.findByPk(id);
      if (!permission)
        return res.status(404).json({ error: "Permission not found" });
      await permission.destroy();
      res.json({ message: "Permission deleted" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  // ------------------ ROLE-PERMISSIONS ------------------ //
async assignPermissionToRole(req, res) {
    try {
      const { role_id, permission_id } = req.body;
      const rp = await RolePermission.create({ role_id, permission_id });
      res.status(201).json(rp);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
};
