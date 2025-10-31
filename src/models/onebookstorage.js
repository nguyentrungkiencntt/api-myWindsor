'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class OneBookStorage extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  OneBookStorage.init({
    code: DataTypes.STRING,
    numberBook: DataTypes.STRING,
    codeBook: DataTypes.STRING,
    espisode: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'OneBookStorage',
  });
  return OneBookStorage;
};