'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CommentPost extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  CommentPost.init({
    codeUser: DataTypes.STRING,
    message: DataTypes.STRING,
    isDelete: DataTypes.BOOLEAN,
    codePost: DataTypes.STRING,
    like: DataTypes.STRING,
    dislike: DataTypes.STRING,
    star: DataTypes.STRING,
    isHide: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'CommentPost',
  });
  return CommentPost;
};