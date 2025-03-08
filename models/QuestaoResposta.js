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
      nivel_dificuldade: {
        type: DataTypes.ENUM('facil', 'medio', 'dificil'),
        allowNull: false
      },
      questao_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "questoes",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      resposta_id: {
        type: DataTypes.INTEGER,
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
