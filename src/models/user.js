'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      User.belongsTo(models.Contact,{foreignKey:"codeUser",targetKey:"codeUser",as:'about'})
      User.belongsTo(models.Address,{foreignKey:"codeUser",targetKey:"codeUser",as:'address'})
      User.hasOne(models.Post,{foreignKey:"codeUser",as:'users'})
      User.belongsTo(models.Role,{foreignKey:"role_user",targetKey:'code',as:'roleUser'})
      User.hasOne(models.Online,{foreignKey:"codeUser",sourceKey:"codeUser",as:'onlineStatus'})
      User.belongsTo(models.ClassStudent,{foreignKey:"codeClass",targetKey:"codeClass",as:'classStudent'})
      User.belongsTo(models.Coin,{foreignKey:"codeUser",targetKey:"codeUser",as:'coinUser'})
      User.belongsTo(models.TopicExam,{foreignKey:"codeUser",targetKey:"codeUser",as:'userExam'})
    }
  }
  User.init({
    username: DataTypes.STRING,
    password: DataTypes.STRING,
    avatar: DataTypes.STRING,
    codeUser: DataTypes.STRING,
    role_user: DataTypes.STRING,
    bio: DataTypes.STRING,
    name: DataTypes.STRING,
    codeClass: DataTypes.STRING,
    birdthday: DataTypes.STRING,
    gender: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};