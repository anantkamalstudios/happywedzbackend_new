module.exports = (sequelize, DataTypes) => {
    const Plan = sequelize.define('Plan', {
        request_id: DataTypes.INTEGER,
        vendor_id: DataTypes.INTEGER,
        title: DataTypes.STRING,
        details: DataTypes.JSONB,
        price: DataTypes.DECIMAL,
        currency: { type: DataTypes.STRING, defaultValue: 'INR' },
        valid_till: DataTypes.DATEONLY,
        status: { type: DataTypes.ENUM('active', 'expired'), defaultValue: 'active' }
    }, {
        tableName: 'plans',
        underscored: true,
        timestamps: true
    });
    return Plan;
};
