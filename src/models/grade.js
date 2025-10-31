'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Grade extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Grade.init({
    codeUser: DataTypes.STRING,
    grade1: DataTypes.STRING,
    grade2: DataTypes.STRING,
    grade3: DataTypes.STRING,
    grade4: DataTypes.STRING,
    grade5: DataTypes.STRING,
    codeGrade: DataTypes.STRING,
    codeMonth: DataTypes.STRING,
    codeYear: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Grade',
  });
  return Grade;
};