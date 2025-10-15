// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const Notification = sequelize.define('Notification', {
//     id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
//     userId: { type: DataTypes.INTEGER, allowNull: false },
//     module: { type: DataTypes.STRING(50), defaultValue: 'general' },
//     reference_id: { type: DataTypes.INTEGER, allowNull: true },
//     message: { type: DataTypes.TEXT, allowNull: false },
//     read: { type: DataTypes.BOOLEAN, defaultValue: false }
// }, {
//     tableName: 'notifications',
//     timestamps: true,
//     createdAt: 'createdAt',
//     updatedAt: false
// });

// module.exports = Notification;
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Notification = sequelize.define('Notification', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING(255), allowNull: true },
    message: { type: DataTypes.TEXT, allowNull: false },
    read_status: { type: DataTypes.BOOLEAN, defaultValue: false },
    type: { type: DataTypes.STRING(50), defaultValue: 'message' },
    payload: { type: DataTypes.JSON, allowNull: true },
    module: { type: DataTypes.STRING(50), defaultValue: 'general' },
    reference_id: { type: DataTypes.INTEGER, allowNull: true }
}, {
    tableName: 'notifications',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = Notification;
