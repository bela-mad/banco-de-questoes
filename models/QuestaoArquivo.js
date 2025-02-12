const { DataTypes } = require("sequelize");
const database = require("../index");

const QuestaoArquivo = database.define(
  "QuestaoArquivo",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    ordem: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
  },
  {
    tableName: "questoes_arquivos",
    timestamps: true,
    underscored: true,
  }
);

module.exports = QuestaoArquivo;
