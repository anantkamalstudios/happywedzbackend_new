// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/database");

// const EinviteCard = sequelize.define(
//   "EinviteCard",
//   {
//     id: {
//       type: DataTypes.UUID,
//       defaultValue: DataTypes.UUIDV4,
//       primaryKey: true,
//     },
//     name: {
//       type: DataTypes.STRING,
//       allowNull: false,
//       validate: {
//         notEmpty: { msg: "Card name is required" },
//       },
//     },
//     cardType: {
//       type: DataTypes.ENUM("wedding_einvite", "save_the_date", "video"),
//       allowNull: false,
//       field: "card_type",
//     },
//     thumbnailUrl: {
//       type: DataTypes.TEXT,
//       allowNull: true,
//       field: "thumbnail_url",
//     },
//     backgroundUrl: {
//       type: DataTypes.TEXT,
//       allowNull: false,
//       field: "background_url",
//       validate: {
//         notEmpty: { msg: "Background image is required" },
//       },
//     },
//     editableFields: {
//       type: DataTypes.JSONB,
//       allowNull: false,
//       defaultValue: [],
//       field: "editable_fields",
//       validate: {
//         isValidFields(value) {
//           if (!Array.isArray(value)) {
//             throw new Error("Editable fields must be an array");
//           }
//           value.forEach((field, index) => {
//             if (!field.id || !field.label || !field.defaultText) {
//               throw new Error(
//                 `Field at index ${index} is missing required properties`
//               );
//             }
//             if (typeof field.x !== "number" || typeof field.y !== "number") {
//               throw new Error(
//                 `Field at index ${index} must have numeric x and y coordinates`
//               );
//             }
//             if (
//               typeof field.fontSize !== "number" ||
//               field.fontSize < 8 ||
//               field.fontSize > 200
//             ) {
//               throw new Error(`Field at index ${index} has invalid font size`);
//             }
//           });
//         },
//       },
//     },
//     isActive: {
//       type: DataTypes.BOOLEAN,
//       defaultValue: true,
//       field: "is_active",
//     },
//   },
//   {
//     tableName: "einvite_cards",
//     underscored: true,
//     timestamps: true,
//     createdAt: "created_at",
//     updatedAt: "updated_at",
//   }
// );

// module.exports = EinviteCard;





const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const EinviteCard = sequelize.define(
  "EinviteCard",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: { msg: "Card name is required" } },
    },
    cardType: {
      type: DataTypes.ENUM("wedding_einvite", "save_the_date", "video"),
      allowNull: false,
      field: "card_type",
    },
    thumbnailUrl: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: "thumbnail_url",
    },
    backgroundUrl: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: "background_url",
      validate: { notEmpty: { msg: "Background image is required" } },
    },
    editableFields: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
      field: "editable_fields",
      validate: {
        isValidFields(value) {
          if (!Array.isArray(value)) {
            throw new Error("Editable fields must be an array");
          }
          value.forEach((field, index) => {
            if (!field.id || !field.label || !field.defaultText) {
              throw new Error(`Field at index ${index} is missing required properties`);
            }
            if (typeof field.x !== "number" || typeof field.y !== "number") {
              throw new Error(`Field at index ${index} must have numeric x and y`);
            }
            if (typeof field.fontSize !== "number" || field.fontSize < 8 || field.fontSize > 200) {
              throw new Error(`Field at index ${index} has invalid font size`);
            }
          });
        },
      },
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      field: "is_active",
    },

    // NEW FIELDS
    isTemplate: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: "is_template",
    },
    ownerUserId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: "owner_user_id",
    },
    originalTemplateId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: "original_template_id",
    },
  },
  {
    tableName: "einvite_cards",
    underscored: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

module.exports = EinviteCard;