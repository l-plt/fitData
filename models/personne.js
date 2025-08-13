'use strict';
import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Personne extends Model {

    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Personne.init({
    prenom: DataTypes.STRING,
    nom: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Personne',
  });
  return Personne;
};