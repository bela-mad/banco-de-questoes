module.exports = (sequelize, DataTypes) => {
  const Resposta = sequelize.define(
    "Resposta",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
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
    // Relacionamento entre Resposta e ConteudoResposta
    Resposta.belongsToMany(models.ConteudoResposta, {
      foreignKey: "resposta_id",
      as: "conteudos_respostas",
    });

    // Relacionamento entre Resposta e Questao
    Resposta.belongsToMany(models.Questao, {
      through: models.QuestaoResposta,
      foreignKey: "resposta_id",
      otherKey: "questao_id",
      as: "questoes",
    });    
  };

  return Resposta;
};
