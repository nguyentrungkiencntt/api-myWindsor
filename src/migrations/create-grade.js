'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Grades', {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.STRING
      },
      codeUser: {
        type: Sequelize.STRING
      },
      grade1: {
        type: Sequelize.STRING
      },
      grade2: {
        type: Sequelize.STRING
      },
      grade3: {
        type: Sequelize.STRING
      },
      grade4: {
        type: Sequelize.STRING
      },
      grade5: {
        type: Sequelize.STRING
      },
      codeGrade: {
        type: Sequelize.STRING
      },
      codeMonth: {
        type: Sequelize.STRING
      },
      codeYear: {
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
    await queryInterface.dropTable('Grades');
  }
};