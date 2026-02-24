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
        allowNull: false,
        validate: {
          isIn: {
            args: [['discursiva', 'objetiva', 'multipla_escolha', 'v_ou_f']],
            msg: "Tipo de resposta inválido."
          }
        }
      }
    },
    {
      tableName: "respostas",
      timestamps: true,
      underscored: true,
      paranoid: true,
    }
  );

  Resposta.associate = (models) => {
    // Relacionamento entre Resposta e ConteudoResposta
    Resposta.hasMany(models.ConteudoResposta, {
      foreignKey: "resposta_id",
      as: "conteudos_respostas",
      onDelete: "CASCADE",
    });

    // Relacionamento entre Resposta e Questao
    Resposta.belongsToMany(models.Questao, {
      through: models.QuestaoResposta,
      foreignKey: "resposta_id",
      otherKey: "questao_id",
      as: "questoes",
      onDelete: "CASCADE",
    });
  };

  return Resposta;
};
