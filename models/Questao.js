module.exports = (sequelize, DataTypes) => {
  const Questao = sequelize.define(
    "Questao",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      fonte: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "A fonte é obrigatória." },
          notEmpty: { msg: "A fonte é obrigatória." },
        },
      },
      status: {
        type: DataTypes.ENUM('pendente', 'ajustes_solicitados', 'aprovada', 'rejeitada'),
        allowNull: false,
        defaultValue: 'aprovada',
      },
      ativo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
      classificacao_pendente: { type: DataTypes.JSON, allowNull: true },
      materia_id: { type: DataTypes.BIGINT, allowNull: true },
      nivel_dificuldade: {
        type: DataTypes.ENUM("facil", "medio", "dificil"),
        allowNull: false,
        validate: {
          isIn: {
            args: [["facil", "medio", "dificil"]],
            msg: "Nível de dificuldade inválido.",
          },
        },
      },
      tipo_resposta: {
        type: DataTypes.ENUM("discursiva", "objetiva", "multipla_escolha", "v_ou_f"),
        allowNull: false,
        validate: {
          isIn: {
            args: [["discursiva", "objetiva", "multipla_escolha", "v_ou_f"]],
            msg: "Tipo de resposta inválido.",
          },
        },
      },
    },
    {
      tableName: "questoes",
      timestamps: true,
      underscored: true,
      paranoid: true,
      hooks: {
        beforeValidate: (questao) => {
          if (typeof questao.fonte === "string") {
            questao.fonte = questao.fonte.trim();
          }
        },
      },
    },
  );

  // Relacionamentos entre outras tabelas
  Questao.associate = (models) => {
    // Relacionamento Questao e Assunto
    Questao.belongsToMany(models.Assunto, {
      through: models.QuestaoAssunto,
      foreignKey: "questao_id",
      otherKey: "assunto_id",
      as: "assuntos",
      onDelete: "CASCADE",
    });

    // Relacionamento Questao e ConteudoQuestao
    Questao.hasMany(models.ConteudoQuestao, {
      foreignKey: "questao_id",
      as: "conteudos_questoes",
      onDelete: "CASCADE",
    });

    // Relacionamento Questao e Resposta
    Questao.belongsToMany(models.Resposta, {
      through: models.QuestaoResposta,
      foreignKey: "questao_id",
      otherKey: "resposta_id",
      as: "respostas",
      onDelete: "CASCADE",
    });

    // Relacionamento Questao e Subassunto
    Questao.belongsToMany(models.Subassunto, {
      through: models.QuestaoSubassunto,
      foreignKey: "questao_id",
      otherKey: "subassunto_id",
      as: "subassuntos",
      onDelete: "CASCADE",
    });
  };

  return Questao;
};
