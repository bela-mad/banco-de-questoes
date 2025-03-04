module.exports = (sequelize, DataTypes) => {
  const Assunto = sequelize.define(
    "Assunto",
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
    },
    {
      tableName: "assuntos",
      timestamps: true,
      underscored: true,
    }
  );

  // Relacionamentos entre outras tabelas
  Assunto.associate = (models) => {
    // Relacionamento entre Assunto e Materia
    Assunto.belongsToMany(models.Materia, {
      through: models.MateriaAssunto,
      foreignKey: "assunto_id",
      otherKey: "materia_id",
      as: "materias",
    });

    // Relacionamento entre Assunto e Questao
    Assunto.belongsToMany(models.Questao, {
      through: models.QuestaoAssunto,
      foreignKey: "assunto_id",
      otherKey: "questao_id",
      as: "questoes",
    });

    // Relacionamento entre Assunto e Subassunto
    Assunto.belongsToMany(models.Subassunto, {
      through: models.AssuntoSubassunto,
      foreignKey: "assunto_id",
      otherKey: "subassunto_id",
      as: "subassuntos",
    });
  };

  return Assunto;
};
