
'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // Define associations here if needed
    }
  }

  User.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: true },
    phone: { type: DataTypes.STRING, allowNull: true },
    role: { type: DataTypes.ENUM('user','vendor','admin'), defaultValue: 'user' },
    weddingVenue: { type: DataTypes.STRING, field: 'wedding_venue' },
    country: { type: DataTypes.STRING },
    city: { type: DataTypes.STRING },
    weddingDate: { type: DataTypes.DATEONLY, field: 'wedding_date' },
    googleId: { type: DataTypes.STRING, field: 'google_id', unique: true },
    otp: { type: DataTypes.STRING },
    otpExpire: { type: DataTypes.DATE, field: 'otp_expire' },
    profileImage: { type: DataTypes.STRING, field: 'profile_image' },
    coverImage: { type: DataTypes.STRING, field: 'cover_image' },
     passwordResetToken: { type: DataTypes.STRING, field: 'password_reset_token' },
    passwordResetExpires: { type: DataTypes.BIGINT, field: 'password_reset_expires' },
    createdAt: { type: DataTypes.DATE, field: 'created_at' },
    updatedAt: { type: DataTypes.DATE, field: 'updated_at' }
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true
  });

  return User;
};
