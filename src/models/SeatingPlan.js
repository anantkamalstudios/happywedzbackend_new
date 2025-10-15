'use strict';
module.exports = (sequelize, DataTypes) => {
    const SeatingPlan = sequelize.define('SeatingPlan', {
        guestId: { type: DataTypes.INTEGER, allowNull: false, field: 'guest_id' },
        table_number: { type: DataTypes.INTEGER, field: 'table_number' },
        seatNumber: { type: DataTypes.INTEGER, field: 'seat_number' }
    }, {
        tableName: 'seating_plan',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    SeatingPlan.associate = (models) => {
        SeatingPlan.belongsTo(models.GuestList, { foreignKey: 'guestId' });
    };

    return SeatingPlan;
};
