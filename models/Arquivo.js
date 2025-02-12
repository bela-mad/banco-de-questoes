const { DataTypes } = require("sequelize");
const database = require("../index");

const Arquivo = database.define(
  "Arquivo",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    nome: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    hash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    tamanho: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "arquivos",
    timestamps: true,
    underscored: true,
  }
);

// Relacionamento entre Arquivo e Questão
Arquivo.associate = (models) => {
  Arquivo.belongsToMany(models.Questao, {
    through: models.QuestaoArquivo,
    foreignKey: "arquivoId",
    otherKey: "questaoId",
    as: "Questoes",
  });
};

module.exports = Arquivo;
