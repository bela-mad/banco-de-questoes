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
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "questoes",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      subassunto_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "subassuntos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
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
