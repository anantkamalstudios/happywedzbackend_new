"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class FAQAnswer extends Model {
    static associate(models) {
      if (models.Vendor && typeof models.Vendor === "function") {
        FAQAnswer.belongsTo(models.Vendor, { foreignKey: "vendor_id" });
      } else {
        console.warn("FAQAnswer.associate: Vendor model not found or invalid");
      }
      if (models.VendorType && typeof models.VendorType === "function") {
        FAQAnswer.belongsTo(models.VendorType, {
          foreignKey: "vendor_type_id",
        });
      } else {
        console.warn(
          "FAQAnswer.associate: VendorType model not found or invalid"
        );
      }
    }
  }

  FAQAnswer.init(
    {
      vendor_id: { type: DataTypes.INTEGER, allowNull: false },
      vendor_type_id: { type: DataTypes.INTEGER },
      faq_question_id: { type: DataTypes.INTEGER, allowNull: false },
      answer: { type: DataTypes.TEXT, allowNull: true },
    },
    {
      sequelize,
      modelName: "FAQAnswer",
      tableName: "faqanswers",
      underscored: true, // converts camelCase to snake_case automatically
    }
  );

  return FAQAnswer;
};




// "use strict";
// const { Model } = require("sequelize");

// module.exports = (sequelize, DataTypes) => {
//   class FAQAnswer extends Model {
//     static associate(models) {
//       // FAQAnswer belongs to Vendor
//       FAQAnswer.belongsTo(models.Vendor, {
//         foreignKey: "vendor_id",
//         as: "vendor",
//       });

//       // FAQAnswer belongs to VendorType
//       FAQAnswer.belongsTo(models.VendorType, {
//         foreignKey: "vendor_type_id",
//         as: "vendorType",
//       });

//       // FAQAnswer belongs to FAQQuestion
//       FAQAnswer.belongsTo(models.FAQQuestion, {
//         foreignKey: "faq_question_id",
//         as: "question",
//       });
//     }
//   }

//   FAQAnswer.init(
//     {
//       vendor_id: { type: DataTypes.INTEGER, allowNull: false },
//       vendor_type_id: { type: DataTypes.INTEGER, allowNull: true },
//       faq_question_id: { type: DataTypes.INTEGER, allowNull: false },

     
//       answer: {
//         type: DataTypes.TEXT,
//         allowNull: true,
//         get() {
//           const raw = this.getDataValue("answer");
//           try {
//             return JSON.parse(raw);
//           } catch {
//             return raw; 
//           }
//         },
//         set(value) {
//           if (typeof value === "object") {
//             this.setDataValue("answer", JSON.stringify(value));
//           } else {
//             this.setDataValue("answer", value);
//           }
//         },
//       },
//     },
//     {
//       sequelize,
//       modelName: "FAQAnswer",
//       tableName: "faqanswers",
//       underscored: true,
//     }
//   );

//   return FAQAnswer;
// };
