const Sequelize = require('sequelize');
const database = require('./db');

const Resposta = database.define('resposta', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true, 
    allowNull: false,
    primaryKey: true
  },
  tipo_resposta: {
    type: Sequelize.ENUM('Discursiva', 'Objetiva', 'Múltipla Escolha', 'V ou F'),
    allowNull: false
  }
  // provavelmente tipo_resposta deve pegar o tipo_questao da questão que ela referencia
  // ao invés de ser um novo campo
})

module.exports = Categoria;