const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const crypto = require("crypto");

const UserInviteCard = sequelize.define(
  "UserInviteCard",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    template_card_id: { type: DataTypes.UUID, allowNull: false },
    customized_data: { type: DataTypes.JSONB, defaultValue: {} },
    card_status: {
      type: DataTypes.ENUM("draft", "published"),
      defaultValue: "draft",
    },
    share_url: { type: DataTypes.STRING, unique: true },
    is_downloaded: { type: DataTypes.BOOLEAN, defaultValue: false },
    download_count: { type: DataTypes.INTEGER, defaultValue: 0 },
    view_count: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  {
    tableName: "user_invite_cards",
    underscored: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    hooks: {
      beforeCreate: (card) => {
        if (!card.share_url) {
          card.share_url = crypto.randomBytes(16).toString("hex");
        }
      },
    },
  }
);

UserInviteCard.associate = (models) => {
  UserInviteCard.belongsTo(models.User, {
    foreignKey: "user_id",
    as: "user",
  });
  UserInviteCard.belongsTo(models.EinviteCard, {
    foreignKey: "template_card_id",
    as: "template",
  });
};

module.exports = UserInviteCard;
