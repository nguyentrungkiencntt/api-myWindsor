'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BookTypeStorage extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  BookTypeStorage.init({
    code: DataTypes.STRING,
    codeType: DataTypes.STRING,
    count: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'BookTypeStorage',
  });
  return BookTypeStorage;
};