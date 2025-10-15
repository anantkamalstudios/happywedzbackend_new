// "use strict";

// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//     class ResetPassword extends Model {
//         static associate(models) {
//             ResetPassword.belongsTo(models.User, { foreignKey: "userId", as: "user" });
//         }
//     }

//     ResetPassword.init(
//         {
//             id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//             userId: { type: DataTypes.INTEGER, allowNull: false },
//             resetPasswordToken: { type: DataTypes.STRING, allowNull: false },
//             resetPasswordExpires: { type: DataTypes.DATE, allowNull: false },
//             isUsed: { type: DataTypes.BOOLEAN, defaultValue: false },
//         },
//         {
//             sequelize,
//             modelName: "ResetPassword",
//             tableName: "reset_passwords",
//             timestamps: true,
//         }
//     );

//     return ResetPassword;
// };
"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class ResetPassword extends Model {
        static associate(models) {
            ResetPassword.belongsTo(models.User, { foreignKey: "userId", as: "user" });
        }
    }

    ResetPassword.init(
        {
            id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
            userId: { type: DataTypes.INTEGER, allowNull: false },
            resetPasswordToken: { type: DataTypes.STRING, allowNull: false },
            resetPasswordExpires: { type: DataTypes.DATE, allowNull: false },
            isUsed: { type: DataTypes.BOOLEAN, defaultValue: false },
        },
        {
            sequelize,
            modelName: "ResetPassword",
            tableName: "reset_passwords",
            timestamps: true,
        }
    );

    return ResetPassword;
};
