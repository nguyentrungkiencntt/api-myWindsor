'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ListQuestion extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      ListQuestion.belongsTo(models.Question, {
        foreignKey: 'codeSet',
        targetKey: 'codeSet',
        as: 'question'
      });
    }
  }
  ListQuestion.init({
    codeTopic: DataTypes.STRING,
    codeQuestion: DataTypes.STRING,
    codeSet: DataTypes.STRING,
    codeSentense: DataTypes.STRING,
    nameSentense: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'ListQuestion',
  });
  return ListQuestion;
};