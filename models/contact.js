'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Contact extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Contact.init({
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    personneId: {
      type: DataTypes.INTEGER,
      references: {
        model: {
          tableName: 'personne',
        },
        key: 'id',
      },
      allowNull: false,
      onDelete: 'CASCADE',
    },
    adresse: DataTypes.STRING,
    telephone: DataTypes.STRING,
    pays: {
      type: DataTypes.ENUM('FR', 'UK'),
    },
  }, {
    sequelize,
    modelName: 'Contact',
  });
  return Contact;
};