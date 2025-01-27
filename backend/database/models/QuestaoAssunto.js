const Sequelize = require('sequelize');
const database = require('../index');

const QuestaoAssunto = database.define("QuestaoAssunto", {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  questaoId: {
    type: Sequelize.INTEGER,
    references: {
      model: "Questoes",
      key: "id",
    },
    allowNull: false,
  },
  categoriaId: {
    type: Sequelize.INTEGER,
    references: {
      model: "Categorias",
      key: "id",
    },
    allowNull: false,
  },
});

module.exports = QuestaoAssunto;