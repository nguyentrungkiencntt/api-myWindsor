'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Post extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Post.belongsTo(models.User,{foreignKey:'codeUser',targetKey:'codeUser',as:'users'})
      Post.belongsTo(models.TitleTag,{foreignKey:'codeTitleTag',targetKey:'codeTitleTag',as:'titleTag'})
      Post.belongsTo(models.Image,{foreignKey:'codeImage',targetKey:'codeImage',as:'imagePost'})
   
    }
  }
  Post.init({
    codeUser: DataTypes.STRING,
    codeTitleTag:DataTypes.STRING,
    title: DataTypes.STRING,
    isDelete: DataTypes.BOOLEAN,
    codePost: DataTypes.STRING,
    desShort: DataTypes.STRING,
    des: DataTypes.TEXT,
    codeImage: DataTypes.STRING,
    typePost: DataTypes.STRING,
    isActive: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'Post',
  });
  return Post;
};