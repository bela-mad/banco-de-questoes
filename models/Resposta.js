const { DataTypes } = require("sequelize");
const database = require("../index");

const Resposta = database.define(
  "Resposta",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true
    },
    texto: {
      type: DataTypes.STRING,
      allowNull: false
    },
    tipo_resposta: {
      type: DataTypes.ENUM('discursiva', 'objetiva', 'multipla_escolha', 'v_ou_f'),
      allowNull: false
    }
  },
  {
    tableName: "respostas",
    timestamps: true,
    underscored: true,
  }
);

Resposta.associate = (models) => {
  // Relacionamento entre Resposta e Questao
  Resposta.belongsTo(models.Questao, {
    through: models.QuestaoResposta,
    foreignKey: "respostaId",
    otherKey: "questaoId",
    as: "Questoes",
  });
};

module.exports = Resposta;
