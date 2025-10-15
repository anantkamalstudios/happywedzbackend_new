'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Photography extends Model {
    static associate(models) {
      Photography.belongsTo(models.PhotographyType, {
        foreignKey: 'photography_type_id',
        as: 'type',
      });
      Photography.belongsTo(models.PhotographyCategory, {
        foreignKey: 'photography_category_id',
        as: 'category',
      });
    }
  }

  Photography.init(
    {
      title: { type: DataTypes.STRING, allowNull: false },
      photography_type_id: { type: DataTypes.INTEGER, allowNull: false },
      photography_category_id: { type: DataTypes.INTEGER, allowNull: false },
      description: DataTypes.TEXT,
      photographer_name: DataTypes.STRING,
      city_name: DataTypes.STRING,
      tags: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
      likes: { type: DataTypes.INTEGER, defaultValue: 0 },
      thumbnails: { type: DataTypes.JSON },  
      images: { type: DataTypes.JSON },      
      status: { type: DataTypes.STRING, defaultValue: 'active' },
    },
    {
      sequelize,
      modelName: 'Photography',
      tableName: 'photography',
      underscored: true,
    }
  );

  return Photography;
};
