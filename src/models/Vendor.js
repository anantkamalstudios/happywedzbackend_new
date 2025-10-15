


'use strict';
const bcrypt = require('bcryptjs');

module.exports = (sequelize, DataTypes) => {
  const Vendor = sequelize.define('Vendor', {
    businessName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    phone: { type: DataTypes.STRING, allowNull: false },
    city: { type: DataTypes.STRING, allowNull: false },
    vendor_type_id: { type: DataTypes.INTEGER, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },

    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    profileImage: DataTypes.STRING,
    years_in_business: DataTypes.INTEGER,
    state: DataTypes.STRING,
    zip: DataTypes.STRING,
    website: DataTypes.STRING,
    passwordResetToken: {
        type: DataTypes.STRING,
      },
      passwordResetExpires: {
        type: DataTypes.BIGINT,
      },
    facebook_link: DataTypes.STRING,
    instagram_link: DataTypes.STRING,
    profile_completed: { type: DataTypes.BOOLEAN, defaultValue: false },
    status: { type: DataTypes.ENUM('pending','approved','rejected'), defaultValue: 'approved' }
  }, {
    tableName: 'vendors',
    hooks: {
      beforeCreate: async (vendor) => {
        if (vendor.password) {
          vendor.password = await bcrypt.hash(vendor.password, 10);
        }
      }
    }
  });

  Vendor.associate = function(models) {
    // A Vendor has many VendorSubCategoryData
    Vendor.hasMany(models.VendorSubCategoryData, {
      foreignKey: "vendor_id",
      as: "subcategoryData",
    });

    Vendor.belongsTo(models.VendorType, { foreignKey: 'vendor_type_id', as: 'vendorType' });
  };

  return Vendor;
};
