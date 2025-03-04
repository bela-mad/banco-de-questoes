module.exports = (sequelize, DataTypes) => {
  const Arquivo = sequelize.define(
    "Arquivo",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      nome: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      hash: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      tamanho: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "arquivos",
      timestamps: true,
      underscored: true,
    }
  );

  // Relacionamento entre Arquivo e Questão
  Arquivo.associate = (models) => {
    Arquivo.belongsToMany(models.Questao, {
      through: models.QuestaoArquivo,
      foreignKey: "arquivo_id",
      otherKey: "questao_id",
      as: "Questoes",
    });
  };

  return Arquivo;
};
