'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BookStorage extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  BookStorage.init({
    code: DataTypes.STRING,
    numberBook: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'BookStorage',
  });
  return BookStorage;
};