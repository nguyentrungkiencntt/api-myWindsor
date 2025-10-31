'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SaveBooks extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      SaveBooks.hasOne(models.Book,{foreignKey:"codeBook",as:"quatify"})
    }
  }
  SaveBooks.init({
    codeBook: DataTypes.STRING,
    code: DataTypes.STRING,
    count: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'SaveBooks',
  });
  return SaveBooks;
};