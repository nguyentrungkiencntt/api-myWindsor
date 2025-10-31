'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Notiuser extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Notiuser.init({
    codeUser: DataTypes.STRING,
    codeAlert: DataTypes.STRING,
    isDelete: DataTypes.BOOLEAN,
    codePost: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Notiuser',
  });
  return Notiuser;
};