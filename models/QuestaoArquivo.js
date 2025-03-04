module.exports = (sequelize, DataTypes) => {

  const QuestaoArquivo = sequelize.define(
    "QuestaoArquivo",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      ordem: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      questaoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "questoes",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      arquivoId: {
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
