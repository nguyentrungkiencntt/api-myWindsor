'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TopicExam extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // TopicExam.hasMany(models.Question, { foreignKey: 'codeTopic', as: "questions" })
      TopicExam.hasMany(models.Question, {
        foreignKey: 'codeTopic',   // hoặc topicExamId nếu bạn dùng id
        sourceKey:'codeTopic',
        as: 'questions'            // alias phải trùng khi include
      });
      TopicExam.hasOne(models.User,{foreignKey:'codeUser',sourceKey:"codeUser",as:'userExam'})
    }
  }
  TopicExam.init({
    codeTopic: DataTypes.STRING,
    nameTopic: DataTypes.STRING,
    codeClass: DataTypes.STRING,
    hours: DataTypes.STRING,
    numberTest: DataTypes.STRING,
    dateTest: DataTypes.STRING,
    hoursTest: DataTypes.STRING,
    dateExprice: DataTypes.STRING,
    hoursExprice: DataTypes.STRING,
    codeUser: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'TopicExam',
  });
  return TopicExam;
};