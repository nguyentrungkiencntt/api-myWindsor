'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class EditSystemContact extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  EditSystemContact.init({
    phone: DataTypes.STRING,
    email: DataTypes.STRING,
    isActive: DataTypes.BOOLEAN,
    location: DataTypes.STRING,
    codeUser: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'EditSystemContact',
  });
  return EditSystemContact;
};