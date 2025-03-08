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
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "questoes",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      assunto_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "assuntos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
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
