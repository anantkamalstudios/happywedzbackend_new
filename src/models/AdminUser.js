// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/database");

// const AdminUser = sequelize.define(
//     "AdminUser",
//     {
//         id: {
//             type: DataTypes.BIGINT,
//             primaryKey: true,
//             autoIncrement: true,
//             allowNull: false,
//         },
//         name: {
//             type: DataTypes.STRING(100),
//             allowNull: false,
//         },
//         mobile: {
//             type: DataTypes.STRING(20),
//             allowNull: true,
//         },
//         email: {
//             type: DataTypes.STRING(100),
//             allowNull: false,
//             unique: true,
//         },
//         password: {
//             type: DataTypes.STRING(255),
//             allowNull: false,
//         },
//         role_id: {
//             type: DataTypes.BIGINT,
//             allowNull: true,
//         },
//     },
//     {
//         tableName: "admin_users",
//         timestamps: true,
//     }
// );

// module.exports = AdminUser;
// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/database");

// const AdminUser = sequelize.define(
//   "AdminUser",
//   {
//     id: {
//       type: DataTypes.BIGINT,
//       primaryKey: true,
//       autoIncrement: true,
//       allowNull: false,
//     },
//     name: {
//       type: DataTypes.STRING(100),
//       allowNull: false,
//     },
//     mobile: {
//       type: DataTypes.STRING(20),
//       allowNull: true,
//     },
//     email: {
//       type: DataTypes.STRING(100),
//       allowNull: false,
//       unique: true,
//     },
//     password: {
//       type: DataTypes.STRING(255),
//       allowNull: false,
//     },
//     role_id: {
//       type: DataTypes.BIGINT,
//       allowNull: true,
//       references: {
//         model: "Roles",
//         key: "id",
//       },
//     },
//   },
//   {
//     tableName: "admin_users",
//     timestamps: true,
//   }
// );
// AdminUser.belongsTo(Role, {
//   foreignKey: "role_id",
//   as: "Roles",
// });

// Role.hasMany(AdminUser, {
//   foreignKey: "role_id",
//   as: "AdminUsers",
// });

// module.exports = AdminUser;



// models/AdminUser.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Role = require("./Role"); // ✅ import Role model

const AdminUser = sequelize.define(
  "AdminUser",
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    mobile: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role_id: {
      type: DataTypes.BIGINT,
      allowNull: true,
      references: {
        model: "Roles", // ✅ table name, not alias
        key: "id",
      },
    },
  },
  {
    tableName: "admin_users",
    timestamps: true,
  }
);

// ✅ Associations (fixed)
AdminUser.belongsTo(Role, {
  foreignKey: "role_id",
  as: "role", // ✅ alias (used in include)
});

Role.hasMany(AdminUser, {
  foreignKey: "role_id",
  as: "adminUsers", // ✅ reverse alias
});

module.exports = AdminUser;

