


// 'use strict';

// const fs = require('fs');
// const path = require('path');
// const Sequelize = require('sequelize');
// const basename = path.basename(__filename);
// const env = process.env.NODE_ENV || 'development';
// const config = require(path.join(__dirname, '/../config/config.json'))[env];

// const db = {};
// // Initialize Sequelize
// let sequelize;
// if (config.use_env_variable) {
//     sequelize = new Sequelize(process.env[config.use_env_variable], config);
// } else {
//     sequelize = new Sequelize(config.database, config.username, config.password, config);
// }

// // Dynamically import all models
// fs.readdirSync(__dirname)
//     .filter(file => file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js')
//     .forEach(file => {
//         const modelImport = require(path.join(__dirname, file));
//         let model;

//         if (typeof modelImport === 'function' && !(modelImport.prototype instanceof Sequelize.Model)) {
//             model = modelImport(sequelize, Sequelize.DataTypes);
//         } else if (typeof modelImport === 'function' && modelImport.prototype instanceof Sequelize.Model) {
//             if (!modelImport.sequelize) {
//                 model = modelImport.init(modelImport.attributes || {}, { sequelize, modelName: modelImport.name });
//             } else {
//                 model = modelImport;
//             }
//         } else {
//             throw new Error(`Invalid model export in file: ${file}`);
//         }

//         db[model.name] = model;
//     });

// // ------------------ Manual Associations ------------------
// // Define associations here after ALL models are loaded
// // RequestPricing <-> User
// if (db.RequestPricing && db.User) {
//     db.RequestPricing.belongsTo(db.User, { foreignKey: 'userId', as: 'user' });
//     db.User.hasMany(db.RequestPricing, { foreignKey: 'userId', as: 'requests' });
// }

// // RequestPricing <-> SubVendor
// if (db.RequestPricing && db.Vendor) {
//     db.RequestPricing.belongsTo(db.Vendor, { foreignKey: 'vendorId', as: 'vendor' });
//     db.Vendor.hasMany(db.RequestPricing, { foreignKey: 'vendorId', as: 'requests' });
// }

// // SubVendor <-> Vendor
// if (db.SubVendor && db.Vendor) {
//     db.SubVendor.belongsTo(db.Vendor, { foreignKey: 'vendor_user_id', as: 'vendor' });
//     db.Vendor.hasMany(db.SubVendor, { foreignKey: 'vendor_user_id', as: 'subVendors' });
// }

// // Notification <-> User
// if (db.Notification && db.User) {
//     db.Notification.belongsTo(db.User, { foreignKey: 'userId', as: 'user' });
//     db.User.hasMany(db.Notification, { foreignKey: 'userId', as: 'notifications' });
// }


// // ------------------ Run Model-Specific Associations ------------------
// // Now run any additional associations defined in individual models
// Object.keys(db).forEach(modelName => {
//     if (db[modelName].associate) {
//         try {
//             db[modelName].associate(db);
//         } catch (error) {
//             console.error(`Error in ${modelName}.associate:`, error.message);
//         }
//     }
// });

// // Attach Sequelize instances
// db.sequelize = sequelize;
// db.Sequelize = Sequelize;

// module.exports = db;
"use strict";

const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || "development";
const config = require(path.join(__dirname, "/../config/config.json"))[env];

const db = {};

// Initialize Sequelize
let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
  );
}

// Dynamically import all models
fs.readdirSync(__dirname)
  .filter(
    (file) =>
      file.indexOf(".") !== 0 && file !== basename && file.slice(-3) === ".js"
  )
  .forEach((file) => {
    const modelImport = require(path.join(__dirname, file));
    let model;

    if (
      typeof modelImport === "function" &&
      !(modelImport.prototype instanceof Sequelize.Model)
    ) {
      model = modelImport(sequelize, Sequelize.DataTypes);
    } else if (
      typeof modelImport === "function" &&
      modelImport.prototype instanceof Sequelize.Model
    ) {
      if (!modelImport.sequelize) {
        model = modelImport.init(modelImport.attributes || {}, {
          sequelize,
          modelName: modelImport.name,
        });
      } else {
        model = modelImport;
      }
    } else {
      throw new Error(`Invalid model export in file: ${file}`);
    }

    db[model.name] = model;
  });

// ------------------ Manual Associations ------------------
// Define associations here after ALL models are loaded
// RequestPricing <-> User
if (db.RequestPricing && db.User) {
  db.RequestPricing.belongsTo(db.User, { foreignKey: "userId", as: "user" });
  db.User.hasMany(db.RequestPricing, { foreignKey: "userId", as: "requests" });
}

// RequestPricing <-> Vendor (updated from SubVendor)
if (db.RequestPricing && db.Vendor) {
  db.RequestPricing.belongsTo(db.Vendor, {
    foreignKey: "vendorId",
    as: "vendor",
  });
  db.Vendor.hasMany(db.RequestPricing, {
    foreignKey: "vendorId",
    as: "requests",
  });
}

// SubVendor <-> Vendor
if (db.SubVendor && db.Vendor) {
  db.SubVendor.belongsTo(db.Vendor, {
    foreignKey: "vendor_user_id",
    as: "vendor",
  });
  db.Vendor.hasMany(db.SubVendor, {
    foreignKey: "vendor_user_id",
    as: "subVendors",
  });
}

// Notification <-> User
if (db.Notification && db.User) {
  db.Notification.belongsTo(db.User, { foreignKey: "userId", as: "user" });
  db.User.hasMany(db.Notification, {
    foreignKey: "userId",
    as: "notifications",
  });
}

// Vendor <-> VendorType
if (db.Vendor && db.VendorType) {
  db.Vendor.belongsTo(db.VendorType, {
    foreignKey: "vendor_type_id",
    as: "vendorType",
  });
  db.VendorType.hasMany(db.Vendor, {
    foreignKey: "vendor_type_id",
    as: "vendors",
  });
}

// VendorSubCategory <-> VendorType
if (db.VendorSubCategory && db.VendorType) {
  db.VendorSubCategory.belongsTo(db.VendorType, {
    foreignKey: "vendor_type_id",
    as: "vendorType",
  });
  db.VendorType.hasMany(db.VendorSubCategory, {
    foreignKey: "vendor_type_id",
    as: "subcategories",
  });
}

// VendorSubCategory <-> Vendor
if (db.VendorSubCategory && db.Vendor) {
  db.VendorSubCategory.hasMany(db.Vendor, {
    foreignKey: "vendor_subcategory_id",
    as: "vendors",
  });
  db.Vendor.belongsTo(db.VendorSubCategory, {
    foreignKey: "vendor_subcategory_id",
    as: "subcategory",
  });
}

// ------------------ Run Model-Specific Associations ------------------
// Now run any additional associations defined in individual models
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    try {
      db[modelName].associate(db);
    } catch (error) {
      console.error(`Error in ${modelName}.associate:`, error.message);
    }
  }
});

// Attach Sequelize instances
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;