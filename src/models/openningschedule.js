'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class OpenningSchedule extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  OpenningSchedule.init({
    title: DataTypes.STRING,
    inforClass: DataTypes.STRING,
    isActive: DataTypes.BOOLEAN,
    dateteach: DataTypes.STRING,
    nameClass: DataTypes.STRING,
    hours: DataTypes.STRING,
    ss: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'OpenningSchedule',
  });
  return OpenningSchedule;
};