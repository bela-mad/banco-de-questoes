module.exports = (sequelize, DataTypes) => {
  const QuestaoResposta = sequelize.define(
    "QuestaoResposta",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      correta: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      questao_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "questoes",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      resposta_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "respostas",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
    },
    {
      tableName: "questoes_respostas",
      timestamps: true,
      underscored: true,
    }
  );

  return QuestaoResposta;
};
