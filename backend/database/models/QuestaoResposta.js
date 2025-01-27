const Sequelize = require('sequelize');
const database = require('../index');

const QuestaoResposta = database.define("QuestaoResposta", {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  correta: {
    type: Sequelize.BOOLEAN,
    allowNull: false
  },
  nivel_dificuldade: {
    type: Sequelize.ENUM('facil', 'medio', 'dificil'),
    allowNull: false
  }
});

module.exports = QuestaoResposta;