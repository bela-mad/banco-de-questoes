module.exports = (sequelize, DataTypes) => {
  const QuestaoSubassunto = sequelize.define(
    "QuestaoSubassunto",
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
      subassunto_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "subassuntos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
        validate: {
          notNull: { msg: "O ID do subassunto é obrigatório." }
        }
      },
    },
    {
      tableName: "questoes_subassuntos",
      timestamps: true,
      underscored: true,
    }
  );

  return QuestaoSubassunto;
};
