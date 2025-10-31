'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class DesClassroom extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  DesClassroom.init({
    code: DataTypes.STRING,
    target: DataTypes.TEXT,
    funct: DataTypes.STRING,
    isActive: DataTypes.BOOLEAN,
    codeImage: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'DesClassroom',
  });
  return DesClassroom;
};