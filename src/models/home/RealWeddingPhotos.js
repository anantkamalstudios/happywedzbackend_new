// const { DataTypes } = require("sequelize");
// const sequelize = require("../../config/database");

// const RealWeddingPhotos = sequelize.define("RealWeddingPhotos", {
//     image: DataTypes.STRING,
//     // data: DataTypes.JSONB,
//     isDeleted: { type: DataTypes.BOOLEAN, defaultValue: false }
// }, { tableName: "RealWeddingPhotos", timestamps: true });

// module.exports = RealWeddingPhotos;
const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const RealWeddingPhotos = sequelize.define("RealWeddingPhotos", {
    image: {
        type: DataTypes.STRING,
        allowNull: false,   // <-- makes this field required
        validate: {
            notEmpty: true  // <-- ensures empty strings are not allowed
        }
    },
    isDeleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, { tableName: "RealWeddingPhotos", timestamps: true });

module.exports = RealWeddingPhotos;
