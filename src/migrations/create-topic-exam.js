'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('TopicExams', {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.STRING
      },
      codeTopic: {
        type: Sequelize.STRING
      },
      nameTopic: {
        type: Sequelize.STRING
      },
      codeClass: {
        type: Sequelize.STRING
      },
      hours: {
        type: Sequelize.STRING
      },
      numberTest: {
        type: Sequelize.STRING
      },
      dateTest: {
        type: Sequelize.STRING
      },
      hoursTest: {
        type: Sequelize.STRING
      },
      dateExprice: {
        type: Sequelize.STRING
      },
      hoursExprice: {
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
    await queryInterface.dropTable('TopicExams');
  }
};