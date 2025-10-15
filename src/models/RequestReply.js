module.exports = (sequelize, DataTypes) => {
    const RequestReply = sequelize.define('RequestReply', {
        request_id: DataTypes.INTEGER,
        sender_id: { type: DataTypes.INTEGER, allowNull: true },
        type: { type: DataTypes.ENUM('message', 'quotation'), defaultValue: 'message' },
        message: DataTypes.TEXT,
        quotation: DataTypes.JSONB
    }, {
        tableName: 'request_replies',
        underscored: true,
        timestamps: true
    });
    return RequestReply;
};
