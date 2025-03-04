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
      timestamps: false,
      underscored: true,
    }
  );

  // Relacionamentos entre outras tabelas
  Assunto.associate = (models) => {
    // Relacionamento entre Assunto e Materia
    Assunto.belongsToMany(models.Materia, {
      through: "MateriaAssunto",
      foreignKey: "assuntoId",
      otherKey: "materiaId",
      as: "materias",
    });

    // Relacionamento entre Assunto e Questao
    Assunto.belongsToMany(models.Questao, {
      through: "QuestaoAssunto",
      foreignKey: "assuntoId",
      otherKey: "questaoId",
      as: "questoes",
    });

    // Relacionamento entre Assunto e Subassunto
    Assunto.belongsToMany(models.Subassunto, {
      through: "AssuntoSubassunto",
      foreignKey: "assuntoId",
      otherKey: "subassuntoId",
      as: "subassuntos",
    });
  };

  return Assunto;
};
