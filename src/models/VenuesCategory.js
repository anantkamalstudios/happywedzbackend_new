// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//     class VenuesCategory extends Model {
//         static associate(models) {

//         }
//     }

//     VenuesCategory.init(
//         {
//             id: {
//                 type: DataTypes.INTEGER,
//                 primaryKey: true,
//                 autoIncrement: true,
//             },
//             section: {
//                 type: DataTypes.ENUM("hero", "venues"),
//                 allowNull: false,
//             },
//             image: {
//                 type: DataTypes.STRING,
//                 allowNull: true,
//             },
//             category: {
//                 type: DataTypes.STRING,
//                 allowNull: true,
//                 unique: "venues_categories_category_unique_for_venues", // matches migration
//             },
//             created_at: {
//                 type: DataTypes.DATE,
//                 allowNull: false,
//                 defaultValue: DataTypes.NOW,
//             },
//             updated_at: {
//                 type: DataTypes.DATE,
//                 allowNull: false,
//                 defaultValue: DataTypes.NOW,
//             },
//             deleted_at: {
//                 type: DataTypes.DATE,
//                 allowNull: true,
//             },
//         },
//         {
//             sequelize,
//             modelName: "VenuesCategory",
//             tableName: "venues_categories",
//             timestamps: false, // using custom timestamps
//             underscored: true, // match snake_case columns
//         }
//     );

//     return VenuesCategory;
// };
"use strict";

module.exports = (sequelize, DataTypes) => {
    const VenuesCategory = sequelize.define(
        "VenuesCategory",
        {
            section: {
                type: DataTypes.ENUM("hero", "venues"),
                allowNull: false,
            },
            category: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            image: {
                type: DataTypes.STRING,
                allowNull: true,
            },
        },
        {
            tableName: "venues_categories",
            underscored: true,
        }
    );

    return VenuesCategory;
};
