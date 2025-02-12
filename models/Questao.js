const { DataTypes } = require("sequelize");
const database = require("../index");

const Questao = database.define(
  "Questao",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true
    },
    enunciado: {
      type: DataTypes.STRING,
      allowNull: false
    },
    tipo_resposta: {
      type: DataTypes.ENUM('discursiva', 'objetiva', 'multipla_escolha', 'v_ou_f'),
      allowNull: false
    }
  },
  {
    tableName: "questoes",
    timestamps: true,
    underscored: true,
  }
);

// Relacionamentos entre outras tabelas
Questao.associate = (models) => {
  // Relacionamento Questao e Arquivo
  Questao.belongsTo(models.Arquivo, {
    through: models.QuestaoArquivo,
    foreignKey: "questaoId",
    otherKey: "arquivoId",
    as: "Arquivos",
  });

  // Relacionamento Questao e Assunto
  Questao.belongsTo(models.Assunto, {
    through: "QuestaoAssunto",
    foreignKey: "questaoId",
    otherKey: "assuntoId",
    as: "Assuntos",
  });

  // Relacionamento Questao e Resposta
  Questao.belongsTo(models.Resposta, {
    through: models.QuestaoResposta,
    foreignKey: "questaoId",
    otherKey: "respostaId",
    as: "Respostas",
  });

  // Relacionamento Questao e Subassunto
  Questao.belongsTo(models.Subassunto, {
    through: "QuestaoSubassunto",
    foreignKey: "questaoId",
    otherKey: "subassuntoId",
    as: "Subassuntos",
  });

};

module.exports = Questao;
