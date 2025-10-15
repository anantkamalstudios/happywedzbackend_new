
// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/database');

// const RealWedding = sequelize.define('RealWedding', {
//     id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
//     userId: { type: DataTypes.INTEGER, allowNull: false },
//     title: { type: DataTypes.STRING, allowNull: false },
//     slug: { type: DataTypes.STRING, allowNull: false },
//     date: { type: DataTypes.DATEONLY, allowNull: false },
//     city: { type: DataTypes.STRING, allowNull: false },
//     venues: { type: DataTypes.JSONB, allowNull: true },
//     bride: { type: DataTypes.JSONB, allowNull: true },
//     groom: { type: DataTypes.JSONB, allowNull: true },
//     story: { type: DataTypes.TEXT, allowNull: true },
//     events: { type: DataTypes.JSONB, allowNull: true },
//     vendors: { type: DataTypes.JSONB, allowNull: true },
//     gallery: { type: DataTypes.JSONB, allowNull: true },
//     highlights: { type: DataTypes.JSONB, allowNull: true },
//     credits: { type: DataTypes.JSONB, allowNull: true },
//     featured: { type: DataTypes.BOOLEAN, defaultValue: false },
//     status: { type: DataTypes.STRING, defaultValue: 'Pending Approval' }
// }, {
//     tableName: 'real_weddings',
//     timestamps: true
// });

// module.exports = RealWedding;
// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/database");

// const RealWedding = sequelize.define("RealWedding", {
//   id: {
//     type: DataTypes.INTEGER,
//     autoIncrement: true,
//     primaryKey: true,
//   },
//   userId: {
//     type: DataTypes.INTEGER,
//     allowNull: false,
//   },
//   title: { type: DataTypes.STRING, allowNull: false },
//   slug: { type: DataTypes.STRING, allowNull: false, unique: true },
//   date: { type: DataTypes.DATEONLY, allowNull: false },
//   city: { type: DataTypes.STRING, allowNull: false },
//   venues: { type: DataTypes.JSON, allowNull: true },
//   bride: { type: DataTypes.JSON, allowNull: true },
//   groom: { type: DataTypes.JSON, allowNull: true },
//   story: { type: DataTypes.TEXT, allowNull: true },
//   events: { type: DataTypes.JSON, allowNull: true },
//   vendors: { type: DataTypes.JSON, allowNull: true },
//   gallery: { type: DataTypes.JSON, allowNull: true },
//   highlights: { type: DataTypes.JSON, allowNull: true },
//   credits: { type: DataTypes.JSON, allowNull: true },
//   featured: { type: DataTypes.BOOLEAN, defaultValue: false },
//   status: { type: DataTypes.ENUM("pending", "approved", "rejected", "published"), defaultValue: "pending" },
// }, {
//   tableName: "realweddings",
//   timestamps: true,
// });

// module.exports = RealWedding;
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const RealWedding = sequelize.define(
  "RealWedding",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    city: { type: DataTypes.STRING, allowNull: false },
    venues: { type: DataTypes.JSONB, allowNull: true },
    bride: { type: DataTypes.JSONB, allowNull: true },
    groom: { type: DataTypes.JSONB, allowNull: true },
    story: { type: DataTypes.TEXT, allowNull: true },
    events: { type: DataTypes.JSONB, allowNull: true },
    vendors: { type: DataTypes.JSONB, allowNull: true },
    gallery: { type: DataTypes.JSONB, allowNull: true },
    highlights: { type: DataTypes.JSONB, allowNull: true },
    credits: { type: DataTypes.JSONB, allowNull: true },
    featured: { type: DataTypes.BOOLEAN, defaultValue: false },
    // status: { type: DataTypes.STRING, defaultValue: "Pending Approval"  },
    // status: { type: DataTypes.STRING, defaultValue: "Published"  },
    status: {
  type: DataTypes.ENUM('pending','published'), // make sure 'published' is included
  defaultValue: 'pending',
},

  },
  {
    tableName: "real_weddings",
    timestamps: true,
  }
);

module.exports = RealWedding;
