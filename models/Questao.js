module.exports = (sequelize, DataTypes) => {
  const Questao = sequelize.define(
    "Questao",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
      },
      fonte: {
        type: DataTypes.STRING,
        allowNull: true
      },
      nivel_dificuldade: {
        type: DataTypes.ENUM('facil', 'medio', 'dificil'),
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
    // Relacionamento Questao e Assunto
    Questao.belongsToMany(models.Assunto, {
      through: models.QuestaoAssunto,
      foreignKey: "questao_id",
      otherKey: "assunto_id",
      as: "assuntos",
    });

    // Relacionamento Questao e ConteudoQuestao
    Questao.hasMany(models.ConteudoQuestao, {
      foreignKey: "questao_id",
      as: "conteudos_questoes",
    });

    // Relacionamento Questao e Resposta
    Questao.belongsToMany(models.Resposta, {
      through: models.QuestaoResposta,
      foreignKey: "questao_id",
      otherKey: "resposta_id",
      as: "respostas",
    });    

    // Relacionamento Questao e Subassunto
    Questao.belongsToMany(models.Subassunto, {
      through: models.QuestaoSubassunto,
      foreignKey: "questao_id",
      otherKey: "subassunto_id",
      as: "subassuntos",
    });
  };

  return Questao;
};