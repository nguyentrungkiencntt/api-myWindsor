'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BookBrrow extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      BookBrrow.hasOne(models.Book,{foreignKey:'codeBook',as:'bookbrrow'})
    }
  }
  BookBrrow.init({
    codeBook: DataTypes.STRING,
    name: DataTypes.STRING,
    phone: DataTypes.STRING,
    count: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'BookBrrow',
  });
  return BookBrrow;
};