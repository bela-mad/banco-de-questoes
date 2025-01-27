const Sequelize = require('sequelize');
const database = require('../index');

const QuestaoArquivo = database.define("questao-arquivos", {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  questaoId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "Questoes",
      key: "id",
    },
    onUpdate: "CASCADE",
    onDelete: "CASCADE",
  },
  arquivoId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: "Arquivos",
      key: "id",
    },
    onUpdate: "CASCADE",
    onDelete: "CASCADE",
  },
  ordem: {
    type: Sequelize.INTEGER,
    allowNull: false
  },
});

module.exports = QuestaoArquivo;