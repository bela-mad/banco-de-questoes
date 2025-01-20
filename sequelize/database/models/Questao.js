const Sequelize = require('sequelize');
const database = require('./db');

const Questao = database.define('questao', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true, 
    allowNull: false,
    primaryKey: true
  },
  enunciado: {
    type: Sequelize.TEXT,
    allowNull: false
  },
  tipo_questao: {
    type: Sequelize.ENUM('Discursiva', 'Objetiva', 'Múltipla Escolha', 'V ou F'),
    allowNull: false
  }
})

module.exports = Questao;