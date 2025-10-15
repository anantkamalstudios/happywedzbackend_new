module.exports = (sequelize, DataTypes) => {
    const Quotation = sequelize.define('Quotation', {
        requestId: DataTypes.INTEGER,
        userId: DataTypes.INTEGER,
        vendorId: DataTypes.INTEGER,
        venueId: DataTypes.INTEGER,
        items: DataTypes.JSONB,
        total: DataTypes.DECIMAL,
        status: { type: DataTypes.ENUM('sent', 'accepted', 'rejected'), defaultValue: 'sent' }
    }, { tableName: 'quotations', timestamps: true });

    Quotation.associate = function (models) {
        Quotation.belongsTo(models.User, { foreignKey: 'userId' });
        Quotation.belongsTo(models.Vendor, { foreignKey: 'vendorId' });
        Quotation.belongsTo(models.RequestPricing, { foreignKey: 'requestId' });
    };

    return Quotation;
};
