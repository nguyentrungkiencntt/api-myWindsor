'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Image extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Image.hasOne(models.Book,{foreignKey:'codeImage',as:'imageBook'})
      Image.hasOne(models.Post,{foreignKey:'codeImage',as:'imagePost'})
    }
  }
  Image.init({
    codeImage: DataTypes.STRING,
    typeImage: DataTypes.STRING,
    image: DataTypes.TEXT,
    isActive: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'Image',
  });
  return Image;
};