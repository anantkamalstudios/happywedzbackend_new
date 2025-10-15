'use strict';
module.exports = (sequelize, DataTypes) => {
  const Invitation = sequelize.define('Invitation', {
    id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    guestId: { type: DataTypes.BIGINT, allowNull: false },
    status: {
      type: DataTypes.ENUM('sent', 'opened', 'accepted', 'declined'),
      defaultValue: 'sent'
    },
    sentAt: { type: DataTypes.DATE },
    respondedAt: { type: DataTypes.DATE }
  }, {
    tableName: 'invitations',
    timestamps: true
  });

  Invitation.associate = (models) => {
    Invitation.belongsTo(models.User, { foreignKey: 'userId' });
    Invitation.belongsTo(models.Guest, { foreignKey: 'guestId' });
  };

  return Invitation;
};
