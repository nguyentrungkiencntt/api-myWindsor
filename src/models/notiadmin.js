'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Notiadmin extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Notiadmin.init({
    codeUser: DataTypes.STRING,
    codeAlert: DataTypes.STRING,
    isDelete: DataTypes.BOOLEAN,
    codeChange: DataTypes.STRING,
    typeAction: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Notiadmin',
  });
  return Notiadmin;
};