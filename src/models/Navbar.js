// // "use strict";
// // const { Model } = require("sequelize");

// // module.exports = (sequelize, DataTypes) => {
// //   class Navbar extends Model {
// //     static associate(models) {
// //       Navbar.hasMany(models.Faq, { foreignKey: "navbarId", as: "faqs" });
// //       Navbar.hasOne(models.HeroSection, { foreignKey: "navbarId", as: "heroSection" });
// //     }
// //   }

// //   Navbar.init(
// //     {
// //       id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
// //       type: { type: DataTypes.STRING, allowNull: false, unique: true },
// //       title: { type: DataTypes.STRING, allowNull: false },
// //       url: { type: DataTypes.STRING, allowNull: false },
// //       isDeleted: { type: DataTypes.BOOLEAN, defaultValue: false },
// //     },
// //     { sequelize, modelName: "Navbar", tableName: "Navbars" }
// //   );

// //   return Navbar;
// // };
// 'use strict';

// module.exports = (sequelize, DataTypes) => {
//   const Navbar = sequelize.define('Navbar', {
//     id: {
//       type: DataTypes.UUID,
//       defaultValue: DataTypes.UUIDV4,
//       primaryKey: true,
//     },
//     title: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     url: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     type: {
//       type: DataTypes.STRING, // e.g., "venues", "faq"
//       allowNull: false,
//     },
//     isDeleted: {
//       type: DataTypes.BOOLEAN,
//       defaultValue: false,
//     },
//   }, {
//     tableName: 'navbars',
//     timestamps: true,
//   });

//   Navbar.associate = (models) => {
//     Navbar.hasMany(models.HeroSection, { foreignKey: 'navbarId', as: 'herosections' });
//     Navbar.hasMany(models.Faq, { foreignKey: 'navbarId', as: 'faqs' });
//   };

//   return Navbar;
// };
// 'use strict';

// module.exports = (sequelize, DataTypes) => {
//   const Navbar = sequelize.define('Navbar', {
//     id: {
//       type: DataTypes.UUID,
//       defaultValue: DataTypes.UUIDV4,
//       primaryKey: true,
//     },
//     title: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     url: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     isDeleted: {
//       type: DataTypes.BOOLEAN,
//       defaultValue: false,
//     },
//   }, {
//     tableName: 'navbars',
//     timestamps: true,
//   });

//   Navbar.associate = (models) => {
//     Navbar.hasMany(models.HeroSection, { foreignKey: 'navbarId', as: 'herosections' });
//     Navbar.hasMany(models.Faq, { foreignKey: 'navbarId', as: 'faqs' });
//   };

//   return Navbar;
// };
// 'use strict';

// module.exports = (sequelize, DataTypes) => {
//   const Navbar = sequelize.define(
//     'Navbar',
//     {
//       id: {
//         type: DataTypes.INTEGER,
//         autoIncrement: true,   // auto increment
//         primaryKey: true,
//         allowNull: false
//       },
//       title: { type: DataTypes.STRING, allowNull: false },
//       url: { type: DataTypes.STRING, allowNull: false },
//       type: { type: DataTypes.STRING, allowNull: false },
//       isDeleted: { type: DataTypes.BOOLEAN, defaultValue: false },
//     },
//     { tableName: 'navbars', timestamps: true }
//   );

//   Navbar.associate = (models) => {
//     Navbar.hasMany(models.HeroSection, { foreignKey: 'navbarId', as: 'herosections' });
//     Navbar.hasMany(models.Faq, { foreignKey: 'navbarId', as: 'faqs' });
//   };

//   return Navbar;
// };
// 'use strict';

// module.exports = (sequelize, DataTypes) => {
//   const Navbar = sequelize.define(
//     'Navbar',
//     {
//       id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//       title: { type: DataTypes.STRING, allowNull: false },
//       url: { type: DataTypes.STRING, allowNull: false },
//       type: { type: DataTypes.STRING, allowNull: false },
//       is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },
//     },
//     {
//       tableName: 'navbars',
//       timestamps: true,
//       underscored: true   // ✅ created_at, updated_at
//     }
//   );

//   Navbar.associate = (models) => {
//     Navbar.hasMany(models.HeroSection, { foreignKey: 'navbar_id', as: 'herosections' });
//     Navbar.hasMany(models.Faq, { foreignKey: 'navbar_id', as: 'faqs' });
//   };

//   return Navbar;
// };
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Navbar = sequelize.define(
    'Navbar',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      url: {
        type: DataTypes.STRING,
        allowNull: false
      },
      type: {
        type: DataTypes.STRING,
        allowNull: false
      },
      isDeleted: {                        // ✅ camelCase in model
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_deleted'               // ✅ maps to DB column
      }
    },
    {
      tableName: 'navbars',
      timestamps: true,
      underscored: true                   // ✅ created_at, updated_at
    }
  );

  Navbar.associate = (models) => {
    Navbar.hasMany(models.HeroSection, {
      foreignKey: 'navbar_id',            // ✅ matches DB column
      as: 'herosections'
    });
    Navbar.hasMany(models.Faq, {
      foreignKey: 'navbar_id',            // ✅ matches DB column
      as: 'faqs'
    });
  };

  return Navbar;
};
