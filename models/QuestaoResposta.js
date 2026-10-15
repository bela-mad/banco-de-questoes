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
      questao_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "questoes",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
        validate: {
          notNull: { msg: "O ID da questão é obrigatório." }
        }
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
        validate: {
          notNull: { msg: "O ID da resposta é obrigatório." }
        }
      },
      correta: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
      alternativa: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      ordem: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    },
    {
      tableName: "questoes_respostas",
      timestamps: true,
      underscored: true,
    }
  );

  return QuestaoResposta;
};
