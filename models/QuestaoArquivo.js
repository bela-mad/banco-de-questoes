module.exports = (sequelize, DataTypes) => {
  const QuestaoArquivo = sequelize.define(
    "QuestaoArquivo",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      ordem: {
        type: DataTypes.INTEGER,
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
      arquivo_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "arquivos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
    },
    {
      tableName: "questoes_arquivos",
      timestamps: true,
      underscored: true,
    }
  );

  return QuestaoArquivo;
};
