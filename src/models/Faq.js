// 'use strict';

// module.exports = (sequelize, DataTypes) => {
//   const Faq = sequelize.define(
//     'Faq',
//     {
//       id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//       navbar_id: { type: DataTypes.INTEGER, allowNull: false },
//       question: { type: DataTypes.STRING, allowNull: false },
//       answer: { type: DataTypes.TEXT, allowNull: false },
//       is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },
//     },
//     {
//       tableName: 'faqs',
//       timestamps: true,
//       underscored: true, // created_at, updated_at
//     }
//   );

//   Faq.associate = (models) => {
//     Faq.belongsTo(models.Navbar, { foreignKey: 'navbar_id', as: 'navbar' });
//   };

//   return Faq;
// };
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Faq = sequelize.define('Faq', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    question: { type: DataTypes.TEXT, allowNull: false },
    answer: { type: DataTypes.TEXT, allowNull: false },
    navbar_id: { type: DataTypes.INTEGER, allowNull: false }, // ✅ must match migration
    is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false }
  }, {
    tableName: 'faqs',
    timestamps: true,
    underscored: true
  });

  Faq.associate = (models) => {
    Faq.belongsTo(models.Navbar, { foreignKey: 'navbar_id', as: 'navbar' });
  };

  return Faq;
};
