'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class LoginWeb extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  LoginWeb.init({
    code: DataTypes.STRING,
    count: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'LoginWeb',
  });
  return LoginWeb;
};