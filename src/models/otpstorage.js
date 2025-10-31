'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class OTPStorage extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  OTPStorage.init({
    codeOTP: DataTypes.STRING,
    code: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'OTPStorage',
  });
  return OTPStorage;
};