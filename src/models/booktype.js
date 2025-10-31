'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BookType extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  BookType.init({
    codeType: DataTypes.STRING,
    codeTopic: DataTypes.STRING,
    nameType: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'BookType',
  });
  return BookType;
};