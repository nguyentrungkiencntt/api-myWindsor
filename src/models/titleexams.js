'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TitleExams extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  TitleExams.init({
    codeExams: DataTypes.STRING,
    nameExams: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'TitleExams',
  });
  return TitleExams;
};