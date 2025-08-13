'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Personnel extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Personnel.init({
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    personneId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Personne',
        key: 'id'
      },
    },
    age: DataTypes.INTEGER,
    taille: DataTypes.FLOAT,
    poids: DataTypes.FLOAT,
  }, {
    sequelize,
    modelName: 'Personnel',
  });
  return Personnel;
};