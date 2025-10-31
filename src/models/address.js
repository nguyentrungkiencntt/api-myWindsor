'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Address extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Address.hasOne(models.User,{foreignKey:'codeUser',as:'address'})
    }
  }
  Address.init({
    vallage: DataTypes.STRING,
    commune: DataTypes.STRING,
    district: DataTypes.STRING,
    city: DataTypes.STRING,
    country: DataTypes.STRING,
    codeUser: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Address',
  });
  return Address;
};