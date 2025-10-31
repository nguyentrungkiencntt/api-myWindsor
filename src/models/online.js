'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Online extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Online.belongsTo(models.User, { foreignKey: "codeUser",targetKey:'codeUser', as: 'user' })
    }
  }
  Online.init({
    codeUser: DataTypes.STRING,
    lastActive: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'Online',
  });
  return Online;
};