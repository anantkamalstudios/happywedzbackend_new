'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class GuestList extends Model {
    static associate(models) {
      GuestList.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }

  GuestList.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: true,
        validate: { isEmail: true },
      },
      group: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('Attending', 'Not Attending', 'Pending'),
        defaultValue: 'Pending',
      },
      type: {
        type: DataTypes.ENUM('Adult', 'Child'),
        allowNull: false,
      },
      menu: {
        type: DataTypes.ENUM('Veg', 'NonVeg', 'All'),
        allowNull: false,
      },
      companions: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      seat_number: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      createdAt: {
        type: DataTypes.DATE,
        field: 'created_at',
      },
      updatedAt: {
        type: DataTypes.DATE,
        field: 'updated_at',
      },
    },
    {
      sequelize,
      modelName: 'GuestList',
      tableName: 'guest_list',
      timestamps: true,
    }
  );

  return GuestList;
};











// 'use strict';
// const { Model } = require('sequelize');

// module.exports = (sequelize, DataTypes) => {
//   class GuestList extends Model {
//     static associate(models) {
//       GuestList.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
//     }
//   }

//   GuestList.init(
//     {
//       id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//       userId: { type: DataTypes.INTEGER, allowNull: false },
//       name: { type: DataTypes.STRING(100), allowNull: false },
//       email: { type: DataTypes.STRING(100) },
//       group: { type: DataTypes.STRING(50) },

//       status: {
//         type: DataTypes.ENUM('Attending', 'Not Attending', 'Pending'),
//         defaultValue: 'Pending'
//       },
//       type: {
//         type: DataTypes.ENUM('Adult', 'Child'),
//         allowNull: false
//       },
//       menu: {
//         type: DataTypes.ENUM('Veg', 'NonVeg', 'All'),
//         allowNull: false
//       },

//       companions: { type: DataTypes.INTEGER, defaultValue: 0 },
//       seat_number: { type: DataTypes.STRING(20) },

//       createdAt: { type: DataTypes.DATE, field: 'created_at' },
//       updatedAt: { type: DataTypes.DATE, field: 'updated_at' }
//     },
//     {
//       sequelize,
//       modelName: 'GuestList',
//       tableName: 'guest_list',
//       timestamps: true
//     }
//   );

//   return GuestList;
// };
