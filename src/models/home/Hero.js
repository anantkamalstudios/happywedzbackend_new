const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const Hero = sequelize.define("Hero", {
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    sub_title: DataTypes.STRING,
    description: DataTypes.TEXT,
    image: DataTypes.STRING,
    cta_text: DataTypes.STRING,
    cta_link: DataTypes.STRING,
    data: DataTypes.JSONB,

    // 👇 Soft delete column
    isDeleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    tableName: "heroes",
    timestamps: true
});

module.exports = Hero;
// const { DataTypes } = require("sequelize");
// const sequelize = require("../../config/database");

// const Hero = sequelize.define("Hero", {
//     title: {
//         type: DataTypes.STRING,
//         allowNull: false,
//         validate: { notEmpty: true }
//     },
//     sub_title: DataTypes.STRING,
//     description: DataTypes.TEXT,

    
//     images: {
//         type: DataTypes.ARRAY(DataTypes.STRING), // Only works in PostgreSQL
//         allowNull: false,
//         validate: {
//             notEmpty: true,
//             len(value) {
//                 if (!Array.isArray(value) || value.length < 3) {
//                     throw new Error("At least 3 images are required for carousel");
//                 }
//             }
//         }
//     },

//     cta_text: DataTypes.STRING,
//     cta_link: DataTypes.STRING,
//     data: DataTypes.JSONB,

//     // Soft delete
//     isDeleted: {
//         type: DataTypes.BOOLEAN,
//         defaultValue: false
//     }
// }, {
//     tableName: "heroes",
//     timestamps: true
// });

// module.exports = Hero;
