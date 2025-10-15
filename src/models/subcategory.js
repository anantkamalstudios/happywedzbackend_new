'use strict';
module.exports = (sequelize, DataTypes) => {
  const Subcategory = sequelize.define('Subcategory', {
    category_id: DataTypes.INTEGER,
    name: DataTypes.STRING,
    estimated: DataTypes.INTEGER,
    final: DataTypes.INTEGER,
    paid: DataTypes.INTEGER
  }, {
    tableName: 'subcategories',
    underscored: true,
    timestamps: true
  });

  Subcategory.associate = (models) => {
    Subcategory.belongsTo(models.Category, { foreignKey: 'category_id', as: 'category' });
    Subcategory.hasMany(models.Expense, { foreignKey: 'subcategory_id', as: 'expenses' });
  };

  return Subcategory;
};
