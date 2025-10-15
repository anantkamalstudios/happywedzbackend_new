module.exports = (sequelize, DataTypes) => {
    const Event = sequelize.define('Event', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        userId: { type: DataTypes.INTEGER },
        title: { type: DataTypes.STRING },
        start: { type: DataTypes.DATE },
        end: { type: DataTypes.DATE },
        location: { type: DataTypes.STRING }
    }, { tableName: 'events', timestamps: true });
    return Event;
};
