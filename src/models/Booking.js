module.exports = (sequelize, DataTypes) => {
    const Booking = sequelize.define('Booking', {
        request_id: DataTypes.INTEGER,
        plan_id: DataTypes.INTEGER,
        user_id: DataTypes.INTEGER,
        vendor_id: DataTypes.INTEGER,
        payment_mode: DataTypes.STRING,
        paid: { type: DataTypes.BOOLEAN, defaultValue: false },
        amount: DataTypes.DECIMAL,
        status: { type: DataTypes.ENUM('pending', 'confirmed', 'cancelled'), defaultValue: 'pending' },
        booked_at: DataTypes.DATE
    }, {
        tableName: 'bookings',
        underscored: true,
        timestamps: true
    });
    return Booking;
};
