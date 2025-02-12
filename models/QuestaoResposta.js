const { DataTypes } = require("sequelize");
const database = require("../index");

const QuestaoResposta = database.define(
  "QuestaoResposta",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true
    },
    correta: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },
    nivel_dificuldade: {
      type: DataTypes.ENUM('facil', 'medio', 'dificil'),
      allowNull: false
    },
  },
  {
    tableName: "questoes_respostas",
    timestamps: true,
    underscored: true,
  }
);

module.exports = QuestaoResposta;
