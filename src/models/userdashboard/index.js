// const { Sequelize, DataTypes } = require('sequelize');
// const configUrl = process.env.DATABASE_URL;
// const sequelize = new Sequelize(configUrl, { dialect: 'postgres', logging: false });

// const db = {};

// db.Sequelize = Sequelize;
// db.sequelize = sequelize;

// // import models
// db.User = require('./user')(sequelize, DataTypes);
// db.Vendor = require('./Vendor')(sequelize, DataTypes);
// db.Booking = require('../booking')(sequelize, DataTypes);
// // db.Quotation = require('../Quotation')(sequelize, DataTypes);
// db.Guest = require('../guest')(sequelize, DataTypes);
// db.Checklist = require('../checklist')(sequelize, DataTypes);
// db.BudgetItem = require('../budgetItem')(sequelize, DataTypes);
// // db.Message = require('./message')(sequelize, DataTypes);
// db.Message = require('../Message')(sequelize, DataTypes);
// db.Event = require('../event')(sequelize, DataTypes);
// db.Review = require('../review')(sequelize, DataTypes);
// db.Notification = require('../notification')(sequelize, DataTypes);

// // associations
// db.User.hasMany(db.Booking, { foreignKey: 'userId' });
// db.Booking.belongsTo(db.User, { foreignKey: 'userId' });

// db.Vendor.hasMany(db.Booking, { foreignKey: 'vendorId' });
// db.Booking.belongsTo(db.Vendor, { foreignKey: 'vendorId' });

// db.User.hasMany(db.Guest, { foreignKey: 'userId' });
// db.Guest.belongsTo(db.User, { foreignKey: 'userId' });

// db.User.hasMany(db.Checklist, { foreignKey: 'userId' });
// db.Checklist.belongsTo(db.User, { foreignKey: 'userId' });

// db.User.hasMany(db.BudgetItem, { foreignKey: 'userId' });
// db.BudgetItem.belongsTo(db.User, { foreignKey: 'userId' });

// // db.User.hasMany(db.Message, { foreignKey: 'fromUserId' });
// // db.Message.belongsTo(db.User, { foreignKey: 'fromUserId' });
// db.User.hasMany(db.Message, { foreignKey: 'fromUserId' });
// db.Message.belongsTo(db.User, { foreignKey: 'fromUserId' });

// db.User.hasMany(db.Event, { foreignKey: 'userId' });
// db.Event.belongsTo(db.User, { foreignKey: 'userId' });

// db.User.hasMany(db.Review, { foreignKey: 'userId' });
// db.Review.belongsTo(db.User, { foreignKey: 'userId' });

// db.User.hasMany(db.Notification, { foreignKey: 'userId' });
// db.Notification.belongsTo(db.User, { foreignKey: 'userId' });

// module.exports = db;


// // Optional: add associations if needed

