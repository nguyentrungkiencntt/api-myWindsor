'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ScheduleTeach extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ScheduleTeach.init({
    codeSchedule: DataTypes.STRING,
    day: DataTypes.STRING,
    hours: DataTypes.STRING,
    codeUser: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'ScheduleTeach',
  });
  return ScheduleTeach;
};