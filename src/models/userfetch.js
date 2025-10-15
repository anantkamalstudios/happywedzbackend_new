"use strict";
module.exports = (sequelize, DataTypes) => {
  const UserFetch = sequelize.define("UserFetch", {
    userId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    city: DataTypes.STRING
  }, {
    tableName: "userfetch",
    underscored: true,
  });

  return UserFetch;
};
