module.exports = (sequelize, DataTypes) => {
  const QuestaoResposta = sequelize.define(
    "QuestaoResposta",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
      },
      correta: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      nivel_dificuldade: {
        type: DataTypes.ENUM('facil', 'medio', 'dificil'),
        allowNull: false
      },
    },
    {
      tableName: "questoes_respostas",
      timestamps: false,
      underscored: true,
    }
  );
  
  return QuestaoResposta;
};