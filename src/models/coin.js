'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Coin extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Coin.hasOne(models.User,{foreignKey:'codeUser',as:"coinUser"})
    }
  }
  Coin.init({
    code: DataTypes.STRING,
    coin: DataTypes.STRING,
    codeUser: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Coin',
  });
  return Coin;
};