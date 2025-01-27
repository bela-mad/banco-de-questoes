const Sequelize = require('sequelize');
const database = require('../index');
const Questao = require('./Questao');
const db = require('../../config/db');

const Arquivo = database.define('arquivo', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  nome: {
    type: Sequelize.STRING,
    allowNull: false
  },
  hash: {
    type: Sequelize.STRING,
    allowNull: false
  },
  tamanho: {
    type: Sequelize.INTEGER,
    allowNull: false
  }
}, db.define);

// Arquivo.belongsToMany(Questao, {
//   through: QuestaoArquivo,
//   foreignKey: 'questaoId',
//   as: "Questoes"
// });

module.exports = Arquivo;