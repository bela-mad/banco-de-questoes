module.exports = (sequelize, DataTypes) => {
  const QuestaoAssunto = sequelize.define(
    "QuestaoAssunto",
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
      assunto_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "assuntos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
        validate: {
          notNull: { msg: "O ID do assunto é obrigatório." }
        }
      },
    },
    {
      tableName: "questoes_assuntos",
      timestamps: true,
      underscored: true,
    }
  );

  return QuestaoAssunto;
};
