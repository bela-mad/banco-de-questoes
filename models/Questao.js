module.exports = (sequelize, DataTypes) => {
  const Questao = sequelize.define(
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
    Questao.belongsToMany(models.Arquivo, {
      through: models.QuestaoArquivo,
      foreignKey: "questaoId",
      otherKey: "arquivoId",
      as: "arquivos",
    });

    // Relacionamento Questao e Assunto
    Questao.belongsToMany(models.Assunto, {
      through: "QuestaoAssunto",
      foreignKey: "questaoId",
      otherKey: "assuntoId",
      as: "assuntos",
    });

    // Relacionamento Questao e Resposta
    Questao.belongsToMany(models.Resposta, {
      through: models.QuestaoResposta,
      foreignKey: "questaoId",
      otherKey: "respostaId",
      as: "respostas",
    });

    // Relacionamento Questao e Subassunto
    Questao.belongsToMany(models.Subassunto, {
      through: "QuestaoSubassunto",
      foreignKey: "questaoId",
      otherKey: "subassuntoId",
      as: "subassuntos",
    });
  };

  return Questao;
};