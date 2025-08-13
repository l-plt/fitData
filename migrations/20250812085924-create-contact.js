'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Contact', {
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
      adresse: {
        type: Sequelize.STRING
      },
      telephone: {
        type: Sequelize.STRING
      },
      pays: {
        type: Sequelize.DataTypes.ENUM('FR', 'UK'),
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
    await queryInterface.dropTable('Contact');
  }
};