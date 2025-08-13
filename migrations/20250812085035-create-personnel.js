'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Personnel', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      personneId: {
        type: Sequelize.INTEGER,
        references: {
          model: {
            tableName: 'personne',
          },
          key: 'id',
        },
        allowNull: false,
        onDelete: 'CASCADE',
      },
      age: {
        type: Sequelize.INTEGER
      },
      taille: {
        type: Sequelize.FLOAT
      },
      poids: {
        type: Sequelize.FLOAT
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Personnel');
  }
};