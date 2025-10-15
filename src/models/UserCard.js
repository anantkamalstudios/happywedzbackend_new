const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const crypto = require("crypto");

const UserCard = sequelize.define(
  "UserCard",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "users", key: "id" },
    },
    template_card_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "einvite_cards", key: "id" },
    },
    customized_data: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {},
    },
    card_status: {
      type: DataTypes.ENUM("draft", "published"),
      allowNull: false,
      defaultValue: "draft",
    },
    share_url: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
    is_downloaded: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    download_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    view_count: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: "user_cards",
    timestamps: true,
    underscored: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    hooks: {
      beforeCreate: async (userCard) => {
        if (!userCard.share_url) {
          userCard.share_url = crypto.randomBytes(16).toString("hex");
        }
      },
    },
  }
);

UserCard.associate = (models) => {
  UserCard.belongsTo(models.EinviteCard, {
    foreignKey: "template_card_id",
    as: "template",
  });

  UserCard.belongsTo(models.User, {
    foreignKey: "user_id",
    as: "user",
  });
};

module.exports = UserCard;






// // const { DataTypes } = require("sequelize");
// // const sequelize = require("../config/database");
// // const crypto = require("crypto");

// // const UserCard = sequelize.define(
// //   "UserCard",
// //   {
// //     id: {
// //       type: DataTypes.INTEGER,
// //       defaultValue: DataTypes.INTEGER,
// //       primaryKey: true,
// //     },
// //     userId: {
// //       type: DataTypes.INTEGER,
// //       allowNull: false,
// //       field: "user_id",
// //       validate: {
// //         notEmpty: { msg: "User ID is required" },
// //       },
// //     },
// //     templateCardId: {
// //       type: DataTypes.UUID,
// //       allowNull: false,
// //       field: "template_card_id",
// //       validate: {
// //         notEmpty: { msg: "Template card ID is required" },
// //       },
// //     },
// //     customizedData: {
// //       type: DataTypes.JSONB,
// //       allowNull: false,
// //       defaultValue: {},
// //       field: "customized_data",
// //       validate: {
// //         isValidData(value) {
// //           if (typeof value !== "object") {
// //             throw new Error("Customized data must be an object");
// //           }
// //         },
// //       },
// //     },
// //     cardStatus: {
// //       type: DataTypes.ENUM("draft", "published"),
// //       allowNull: false,
// //       defaultValue: "draft",
// //       field: "card_status",
// //     },
// //     shareUrl: {
// //       type: DataTypes.STRING,
// //       allowNull: true,
// //       unique: true,
// //       field: "share_url",
// //     },
// //     isDownloaded: {
// //       type: DataTypes.BOOLEAN,
// //       defaultValue: false,
// //       field: "is_downloaded",
// //     },
// //     downloadCount: {
// //       type: DataTypes.INTEGER,
// //       defaultValue: 0,
// //       field: "download_count",
// //     },
// //     viewCount: {
// //       type: DataTypes.INTEGER,
// //       defaultValue: 0,
// //       field: "view_count",
// //     },
// //   },
// //   {
// //     tableName: "user_cards",
// //     underscored: true,
// //     timestamps: true,
// //     createdAt: "created_at",
// //     updatedAt: "updated_at",
// //     hooks: {
// //       beforeCreate: async (userCard) => {
// //         if (!userCard.shareUrl) {
// //           userCard.shareUrl = crypto.randomBytes(16).toString("hex");
// //         }
// //       },
// //     },
// //   }
// // );

// // UserCard.associate = (models) => {
// //   UserCard.belongsTo(models.EinviteCard, {
// //     foreignKey: "templateCardId",
// //     as: "template",
// //   });

// //   UserCard.hasMany(models.CardPurchase, {
// //     foreignKey: "userCardId",
// //     as: "purchases",
// //   });
// // };

// // module.exports = UserCard;
// // const { DataTypes } = require("sequelize");
// // const sequelize = require("../config/database");
// // const crypto = require("crypto");

// // const UserCard = sequelize.define(
// //   "UserCard",
// //   {
// //     id: {
// //       type: DataTypes.INTEGER,
// //       primaryKey: true,
// //       autoIncrement: true,
// //     },
// //     userId: {
// //       type: DataTypes.INTEGER,
// //       allowNull: false,
// //       field: "user_id",
// //       validate: {
// //         notEmpty: { msg: "User ID is required" },
// //       },
// //     },
// //     templateCardId: {
// //       type: DataTypes.UUID,
// //       allowNull: false,
// //       field: "template_card_id",
// //       validate: {
// //         notEmpty: { msg: "Template card ID is required" },
// //       },
// //     },
// //     customizedData: {
// //       type: DataTypes.JSONB,
// //       allowNull: false,
// //       defaultValue: {},
// //       field: "customized_data",
// //     },
// //     cardStatus: {
// //       type: DataTypes.ENUM("draft", "published"),
// //       allowNull: false,
// //       defaultValue: "draft",
// //       field: "card_status",
// //     },
// //     shareUrl: {
// //       type: DataTypes.STRING,
// //       allowNull: true,
// //       unique: true,
// //       field: "share_url",
// //     },
// //     isDownloaded: {
// //       type: DataTypes.BOOLEAN,
// //       defaultValue: false,
// //       field: "is_downloaded",
// //     },
// //     downloadCount: {
// //       type: DataTypes.INTEGER,
// //       defaultValue: 0,
// //       field: "download_count",
// //     },
// //     viewCount: {
// //       type: DataTypes.INTEGER,
// //       defaultValue: 0,
// //       field: "view_count",
// //     },
// //   },
// //   {
// //     tableName: "user_cards",
// //     underscored: true,
// //     timestamps: true,
// //     createdAt: "created_at",
// //     updatedAt: "updated_at",
// //     hooks: {
// //       beforeCreate: async (userCard) => {
// //         if (!userCard.shareUrl) {
// //           userCard.shareUrl = crypto.randomBytes(16).toString("hex");
// //         }
// //       },
// //     },
// //   }
// // );

// // UserCard.associate = (models) => {
// //   UserCard.belongsTo(models.EinviteCard, {
// //     foreignKey: "templateCardId",
// //     as: "template",
// //   });

// //   UserCard.hasMany(models.CardPurchase, {
// //     foreignKey: "userCardId",
// //     as: "purchases",
// //   });
// // };

// // module.exports = UserCard;



// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/database");
// const crypto = require("crypto");

// const UserCard = sequelize.define(
//   "UserCard",
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//     },

//     userId: {
//       type: DataTypes.INTEGER,
//       allowNull: false,
//       field: "user_id",
//       validate: {
//         notEmpty: { msg: "User ID is required" },
//         isInt: { msg: "User ID must be an integer" },
//       },
//     },

//     templateCardId: {
//       type: DataTypes.UUID,
//       allowNull: false,
//       field: "template_card_id",
//       validate: {
//         notEmpty: { msg: "Template card ID is required" },
//         isUUID: 4,
//       },
//     },

//     customizedData: {
//       type: DataTypes.JSONB,
//       allowNull: false,
//       defaultValue: {},
//       field: "customized_data",
//     },

//     cardStatus: {
//       type: DataTypes.ENUM("draft", "published"),
//       allowNull: false,
//       defaultValue: "draft",
//       field: "card_status",
//     },

//     shareUrl: {
//       type: DataTypes.STRING,
//       allowNull: true,
//       unique: true,
//       field: "share_url",
//     },

//     isDownloaded: {
//       type: DataTypes.BOOLEAN,
//       defaultValue: false,
//       field: "is_downloaded",
//     },

//     downloadCount: {
//       type: DataTypes.INTEGER,
//       defaultValue: 0,
//       field: "download_count",
//     },

//     viewCount: {
//       type: DataTypes.INTEGER,
//       defaultValue: 0,
//       field: "view_count",
//     },
//   },
//   {
//     tableName: "user_cards",
//     underscored: true,
//     timestamps: true,
//     createdAt: "created_at",
//     updatedAt: "updated_at",
//     hooks: {
//       beforeValidate: (userCard) => {
//         if (typeof userCard.userId === "string" && !isNaN(userCard.userId)) {
//           userCard.userId = parseInt(userCard.userId, 10);
//         }
//       },
//       beforeCreate: async (userCard) => {
//         if (!userCard.shareUrl) {
//           userCard.shareUrl = crypto.randomBytes(16).toString("hex");
//         }
//       },
//     },
//   }
// );

// UserCard.associate = (models) => {
//   UserCard.belongsTo(models.EinviteCard, {
//     foreignKey: "templateCardId",
//     targetKey: "id",
//     as: "template",
//   });

//   UserCard.hasMany(models.CardPurchase, {
//     foreignKey: "userCardId",
//     sourceKey: "id",
//     as: "purchases",
//   });
// };

// module.exports = UserCard;
