const Sequelize = require('sequelize');
const database = require('../index');
const Arquivo = require('./Arquivo');
const QuestaoArquivo = require('./QuestaoArquivo');
const db = require('../../config/db');

const Questao = database.define('questoes', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  enunciado: {
    type: Sequelize.STRING,
    allowNull: false
  },
  tipo_resposta: {
    type: Sequelize.ENUM('discursiva', 'objetiva', 'multipla_escolha', 'v_ou_f'),
    allowNull: false
  }
}, db.define);

// Questao.belongsToMany(Arquivo, {
//   through: QuestaoArquivo,
//   foreignKey: 'arquivoId',
//   as: "Arquivos"
// });

module.exports = Questao;