'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Book extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Book.belongsTo(models.Image,{foreignKey:'codeImage',targetKey:'codeImage',as:'imageBook'})
      Book.belongsTo(models.BookTopic,{foreignKey:'codeTopic',targetKey:'codeTopic',as:'topic'})
      Book.belongsTo(models.SaveBooks,{foreignKey:'codeBook',targetKey:'codeBook',as:'quatify'})
      Book.belongsTo(models.BookBrrow,{foreignKey:'codeBook',targetKey:'codeBook',as:'bookbrrow'})
    }
  }
  Book.init({
    codeBook: DataTypes.STRING,
    isActive: DataTypes.BOOLEAN,
    title: DataTypes.STRING,
    author: DataTypes.STRING,
    des: DataTypes.TEXT,
    desShort: DataTypes.TEXT,
    codeImage: DataTypes.STRING,
    codeType: DataTypes.STRING,
    codeTopic: DataTypes.STRING,
    publishouse: DataTypes.STRING,
    yearpublish: DataTypes.STRING,
    posStorage: DataTypes.STRING,
    laguage: DataTypes.STRING,
    numberPage: DataTypes.STRING,
    codeUser: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Book',
  });
  return Book;
};