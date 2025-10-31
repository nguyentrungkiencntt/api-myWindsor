'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Question extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // Question.belongsTo(models.TopicExam,{foreignKey:"codeTopic",as:"que"})
      Question.belongsTo(models.TopicExam, {
        foreignKey: 'codeTopic',
        targetKey:'codeTopic',
        as: 'topicExam'
      });
      Question.hasMany(models.ListQuestion, {
        foreignKey: 'codeSet',
        sourceKey:'codeSet',
        as: 'answers'
      });
    }
  }
  Question.init({
    codeTopic: DataTypes.STRING,
    codeQuestion: DataTypes.STRING,
    nameQuestion: DataTypes.STRING,
    codeSet: DataTypes.STRING,
    answer: DataTypes.STRING,
    image: DataTypes.TEXT,
    title: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Question',
  });
  return Question;
};