// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//     class Blog extends Model {
//         static associate(models) { }
//     }
//     Blog.init(
//         {
//             type: { type: DataTypes.ENUM("hero", "post"), allowNull: false },
//             heroTitle: DataTypes.STRING,
//             heroSubtitle: DataTypes.STRING,
//             postTitle: DataTypes.STRING,
//             postCategory: DataTypes.STRING,
//             postDescription: DataTypes.TEXT,
//             // postTags: DataTypes.ARRAY(DataTypes.STRING),
//             postTags: {
//                 type: DataTypes.JSON,   // JSON array rakhenge
//                 allowNull: true
//             },

//             status: {
//                 type: DataTypes.ENUM("draft", "published"),
//                 defaultValue: "draft",
//             },
//             images: DataTypes.ARRAY(DataTypes.STRING),
//         },
//         {
//             sequelize,
//             modelName: "Blog",
//         }
//     );
//     return Blog;
// };
"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Blog extends Model {
        static associate(models) { }
    }
    Blog.init(
        {
            type: { type: DataTypes.ENUM("hero", "post"), allowNull: false },
            heroTitle: DataTypes.STRING,
            heroSubtitle: DataTypes.STRING,
            postTitle: DataTypes.STRING,
            postCategory: DataTypes.STRING,
            postDescription: DataTypes.TEXT,
            postTags: {
                type: DataTypes.JSON,   // JSON array
                allowNull: true
            },
            status: {
                type: DataTypes.ENUM("draft", "published"),
                defaultValue: "draft",
            },
            images: DataTypes.STRING, // single image path

        },
        {
            sequelize,
            modelName: "Blog",
        }
    );
    return Blog;
};
