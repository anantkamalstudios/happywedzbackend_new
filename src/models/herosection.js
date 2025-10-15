'use strict';

module.exports = (sequelize, DataTypes) => {
  const HeroSection = sequelize.define(
    'HeroSection',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      title: { type: DataTypes.STRING, allowNull: false },
      subtitle: { type: DataTypes.STRING },
      image: { type: DataTypes.STRING },
      navbar_id: { type: DataTypes.INTEGER, allowNull: false },
      is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },
    },
    { tableName: 'hero_sections', timestamps: true, underscored: true }
  );

  HeroSection.associate = (models) => {
    HeroSection.belongsTo(models.Navbar, { foreignKey: 'navbar_id', as: 'navbar' });
  };

  return HeroSection;
};
