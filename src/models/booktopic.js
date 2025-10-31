'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BookTopic extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      BookTopic.hasOne(models.Book,{foreignKey:'codeTopic',as:'topic'})
    }
  }
  BookTopic.init({
    codeTopic: DataTypes.STRING,
    nameTopic: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'BookTopic',
  });
  return BookTopic;
};