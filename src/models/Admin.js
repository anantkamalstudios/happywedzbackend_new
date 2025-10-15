// // models/Admin.js
// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/database");

// const Admin = sequelize.define("Admin", {
//     id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
//     name: { type: DataTypes.STRING, allowNull: false },
//     email: { type: DataTypes.STRING, allowNull: false, unique: true },
//     password: { type: DataTypes.STRING, allowNull: false },
// }, { tableName: "Admins", timestamps: true });

// module.exports = Admin;
// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/database");
// const bcrypt = require("bcrypt");

// const Admin = sequelize.define("Admin", {
//     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//     name: { type: DataTypes.STRING, allowNull: false },
//     email: { type: DataTypes.STRING, allowNull: false, unique: true },
//     password: { type: DataTypes.STRING, allowNull: false },
//     role: { type: DataTypes.ENUM("admin"), defaultValue: "admin" },
//     status: { type: DataTypes.ENUM("active", "banned"), defaultValue: "active" }
// }, {
//     timestamps: true,
//     hooks: {
//         beforeCreate: async (admin) => { if (admin.password) admin.password = await bcrypt.hash(admin.password, 10); }
//     }
// });

// module.exports = Admin;



const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const bcrypt = require("bcrypt");

const Admin = sequelize.define("Admin", {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM("admin"), defaultValue: "admin" },
    status: { type: DataTypes.ENUM("active", "banned"), defaultValue: "active" },
    otp: { type: DataTypes.STRING, allowNull: true },
    otpExpiresAt: { type: DataTypes.DATE, allowNull: true },
    googleId: { type: DataTypes.STRING, allowNull: true },
}, {
    tableName: "Admins",
    timestamps: true,
    hooks: {
        beforeCreate: async (admin) => {
            if (admin.password) admin.password = await bcrypt.hash(admin.password, 10);
        },
        beforeUpdate: async (admin) => {
            if (admin.changed("password")) {
                admin.password = await bcrypt.hash(admin.password, 10);
            }
        }
    }
});

module.exports = Admin;
