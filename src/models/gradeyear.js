'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class GradeYear extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  GradeYear.init({
    codeYear: DataTypes.STRING,
    year: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'GradeYear',
  });
  return GradeYear;
};