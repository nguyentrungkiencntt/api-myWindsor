'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Books', {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.STRING
      },
      codeBook: {
        type: Sequelize.STRING
      },
      isActive: {
        type: Sequelize.BOOLEAN
      },
      title: {
        type: Sequelize.STRING
      },
      author: {
        type: Sequelize.STRING
      },
      des: {
        type: Sequelize.TEXT('long')
      },
      desShort: {
        type: Sequelize.TEXT('long')
      },
      codeImage: {
        type: Sequelize.STRING
      },
      codeType: {
        type: Sequelize.STRING
      },
      codeTopic: {
        type: Sequelize.STRING
      },
      publishouse: {
        type: Sequelize.STRING
      },
      yearpublish: {
        type: Sequelize.STRING
      },
      posStorage: {
        type: Sequelize.STRING
      },
      laguage: {
        type: Sequelize.STRING
      },
      numberPage: {
        type: Sequelize.STRING
      },
      codeUser: {
        type: Sequelize.STRING
      },
      createdAt: {
        allowNull: false,
        type: "TIMESTAMP",
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: "TIMESTAMP",
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Books');
  }
};