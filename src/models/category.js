'use strict';
module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define('Category', {
    budget_id: DataTypes.INTEGER,
    name: DataTypes.STRING,
    amount: DataTypes.INTEGER
  }, {
    tableName: 'categories',
    underscored: true,
    timestamps: true
  });

  Category.associate = (models) => {
    Category.belongsTo(models.Budget, { foreignKey: 'budget_id', as: 'budget' });
    Category.hasMany(models.Subcategory, { foreignKey: 'category_id', as: 'subcategories' });
    Category.hasMany(models.Expense, { foreignKey: 'category_id', as: 'expenses' });
  };

  return Category;
};
