'use strict';
module.exports = (sequelize, DataTypes) => {
  const Guest = sequelize.define('Guest', {
    id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    firstName: { type: DataTypes.STRING, allowNull: false },
    lastName: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING },
    phone: { type: DataTypes.STRING },
    rsvpStatus: {
      type: DataTypes.ENUM('pending', 'attending', 'not_attending'),
      defaultValue: 'pending'
    },
    group: { type: DataTypes.STRING },
    mealPreference: { type: DataTypes.STRING },
    plusOneAllowed: { type: DataTypes.BOOLEAN, defaultValue: false },
    plusOneName: { type: DataTypes.STRING },
    notes: { type: DataTypes.TEXT }
  }, {
    tableName: 'guests',
    timestamps: true
  });

  Guest.associate = (models) => {
    Guest.belongsTo(models.User, { foreignKey: 'userId' });
    Guest.hasMany(models.Invitation, { foreignKey: 'guestId' });
  };

  return Guest;
};
