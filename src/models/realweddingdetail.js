'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class RealWeddingDetail extends Model {
    static associate(models) {
      this.belongsTo(models.User, { foreignKey: 'user_id' });
    }
  }
  RealWeddingDetail.init({
    // id: { type: DataTypes.UUID, primaryKey: true, defaultValue: DataTypes.UUIDV4 },
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: DataTypes.STRING,
    slug: DataTypes.STRING,
    weddingDate: { type: DataTypes.DATEONLY, field:'wedding_date' },
    city: DataTypes.STRING,
    venues: DataTypes.JSONB,
    brideName: DataTypes.STRING,
    brideBio: DataTypes.TEXT,
    groomName: DataTypes.STRING,
    groomBio: DataTypes.TEXT,
    story: DataTypes.TEXT,
    events: DataTypes.JSONB,
    vendors: DataTypes.JSONB,
    coverPhoto: DataTypes.STRING,
    highlightPhotos: DataTypes.JSONB,
    allPhotos: DataTypes.JSONB,
    themes: DataTypes.JSONB,
    brideOutfit: DataTypes.STRING,
    groomOutfit: DataTypes.STRING,
    specialMoments: DataTypes.TEXT,
    photographer: DataTypes.STRING,
    makeup: DataTypes.STRING,
    decor: DataTypes.STRING,
    additionalCredits: DataTypes.JSONB,
    status: { type: DataTypes.ENUM('draft','pending','published','rejected'), defaultValue:'pending' },
    featured: { type: DataTypes.BOOLEAN, defaultValue:false },
    user_id: DataTypes.INTEGER,
    user_email: DataTypes.STRING
  }, { sequelize, modelName: 'RealWeddingDetail', tableName: 'real_wedding_details', underscored:true, timestamps:true });
  return RealWeddingDetail;
};
