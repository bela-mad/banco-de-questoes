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
    },
    {
      tableName: "questoes_arquivos",
      timestamps: true,
      underscored: true,
    }
  );

  return QuestaoArquivo;
};
