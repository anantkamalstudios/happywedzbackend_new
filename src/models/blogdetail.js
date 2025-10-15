// models/BlogDetail.js
"use strict";

module.exports = (sequelize, DataTypes) => {
  const BlogDetail = sequelize.define(
    "BlogDetail",
    {
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      shortDescription: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      fullDescription: {
        type: DataTypes.TEXT,
        allowNull: true,
        get() {
          const raw = this.getDataValue("fullDescription");
          return raw ? JSON.parse(raw) : [];
        },
        set(val) {
          this.setDataValue("fullDescription", JSON.stringify(val || []));
        }
      },
      images: {
        type: DataTypes.TEXT,
        allowNull: true,
        get() {
          const raw = this.getDataValue("images");
          return raw ? JSON.parse(raw) : [];
        },
        set(val) {
          this.setDataValue("images", JSON.stringify(val || []));
        }
      },
      author: {
        type: DataTypes.STRING,
        allowNull: true
      },
      authorImage: {
        type: DataTypes.STRING,
        allowNull: true
      },
      category: {
        type: DataTypes.STRING,
        allowNull: true
      },
      tags: {
        type: DataTypes.TEXT,
        allowNull: true,
        get() {
          const raw = this.getDataValue("tags");
          return raw ? JSON.parse(raw) : [];
        },
        set(val) {
          this.setDataValue("tags", JSON.stringify(val || []));
        }
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "Published"
      },
      readTime: {
        type: DataTypes.STRING,
        allowNull: true
      },
      views: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      likes: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
      }
    },
    {
      tableName: "blogdtails",
      timestamps: true,
      createdAt: "createdDate",
      updatedAt: "updatedDate"
    }
  );

  return BlogDetail;
};









// "use strict";

// module.exports = (sequelize, DataTypes) => {
//   const BlogDetail = sequelize.define(
//     "BlogDetail",
//     {
//       // id auto created by Sequelize
//       title: {
//         type: DataTypes.STRING,
//         allowNull: false
//       },
//       description: {
//         type: DataTypes.TEXT,
//         allowNull: true
//       },
//       // store array of image filenames or URLs as JSON string
//       images: {
//         type: DataTypes.TEXT,
//         allowNull: true,
//         // store as JSON string
//         get() {
//           const raw = this.getDataValue("images");
//           return raw ? JSON.parse(raw) : [];
//         },
//         set(val) {
//           this.setDataValue("images", JSON.stringify(val || []));
//         }
//       },
//       author: {
//         type: DataTypes.STRING,
//         allowNull: true
//       },
//       authorImage: {
//         type: DataTypes.STRING,
//         allowNull: true
//       },
//       category: {
//         type: DataTypes.STRING,
//         allowNull: true
//       },
//       tags: {
//         type: DataTypes.TEXT,
//         allowNull: true,
//         get() {
//           const raw = this.getDataValue("tags");
//           return raw ? JSON.parse(raw) : [];
//         },
//         set(val) {
//           this.setDataValue("tags", JSON.stringify(val || []));
//         }
//       },
//       status: {
//         type: DataTypes.STRING,
//         allowNull: false,
//         defaultValue: "Published"
//       },
//       readTime: {
//         type: DataTypes.STRING,
//         allowNull: true
//       },
//       views: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         defaultValue: 0
//       },
//       likes: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         defaultValue: 0
//       }
//     },
//     {
//       tableName: "blogdtails",
//       underscored: false,
//       timestamps: true,
//       createdAt: "createdDate",
//       updatedAt: "updatedDate"
//     }
//   );

//   return BlogDetail;
// };
// "use strict";

// module.exports = (sequelize, DataTypes) => {
//   const BlogDetail = sequelize.define(
//     "BlogDetail",
//     {
//       title: {
//         type: DataTypes.STRING,
//         allowNull: false
//       },
//       shortDescription: {
//         type: DataTypes.TEXT,
//         allowNull: true
//       },
//       // fullDescription stored as JSON string array
//       fullDescription: {
//         type: DataTypes.TEXT,
//         allowNull: true,
//         get() {
//           const raw = this.getDataValue("fullDescription");
//           return raw ? JSON.parse(raw) : [];
//         },
//         set(val) {
//           this.setDataValue("fullDescription", JSON.stringify(val || []));
//         }
//       },
//       images: {
//         type: DataTypes.TEXT,
//         allowNull: true,
//         get() {
//           const raw = this.getDataValue("images");
//           return raw ? JSON.parse(raw) : [];
//         },
//         set(val) {
//           this.setDataValue("images", JSON.stringify(val || []));
//         }
//       },
//       author: {
//         type: DataTypes.STRING,
//         allowNull: true
//       },
//       authorImage: {
//         type: DataTypes.STRING,
//         allowNull: true
//       },
//       category: {
//         type: DataTypes.STRING,
//         allowNull: true
//       },
//       tags: {
//         type: DataTypes.TEXT,
//         allowNull: true,
//         get() {
//           const raw = this.getDataValue("tags");
//           return raw ? JSON.parse(raw) : [];
//         },
//         set(val) {
//           this.setDataValue("tags", JSON.stringify(val || []));
//         }
//       },
//       status: {
//         type: DataTypes.STRING,
//         allowNull: false,
//         defaultValue: "Published"
//       },
//       readTime: {
//         type: DataTypes.STRING,
//         allowNull: true
//       },
//       views: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         defaultValue: 0
//       },
//       likes: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//         defaultValue: 0
//       }
//     },
//     {
//       tableName: "blogdtails",
//       underscored: false,
//       timestamps: true,
//       createdAt: "createdDate",
//       updatedAt: "updatedDate"
//     }
//   );

//   return BlogDetail;
// };
