// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/database");

// const Role = sequelize.define("Role", {
//   id: {
//     type: DataTypes.BIGINT,
//     autoIncrement: true,
//     primaryKey: true,
//   },
//   name: {
//     type: DataTypes.STRING,
//     allowNull: false,
//   },
// }, {
//   tableName: "Roles", // ðŸ‘ˆ match your migration
//   timestamps: true,   // enable createdAt, updatedAt if your table has them
// });


// module.exports = Role;
// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/database");

// const Role = sequelize.define(
//   "Role",
//   {
//     id: {
//       type: DataTypes.BIGINT,
//       primaryKey: true,
//       autoIncrement: true,
//     },
//     name: {
//       type: DataTypes.STRING(100),
//       allowNull: false,
//     },
//   },
//   {
//     tableName: "Roles", 
//     timestamps: true,
//   }
// );

// Role.associate = (models) => {
//   Role.hasMany(models.AdminUser, {
//     foreignKey: "id",
//     as: "adminUsers",
//   });
// };

// module.exports = Role;
// models/Role.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Role = sequelize.define(
  "Role",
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
  },
  {
    tableName: "Roles", // ✅ table name in database
    timestamps: true,
  }
);

module.exports = Role;
