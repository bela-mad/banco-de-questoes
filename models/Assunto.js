const { DataTypes } = require("sequelize");
const database = require("../index");

const Assunto = database.define(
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
    through: "MateriaAssunto",
    foreignKey: "assuntoId",
    otherKey: "materiaId",
    as: "Materias",
  });

  // Relacionamento entre Assunto e Questao
  Assunto.belongsToMany(models.Questao, {
    through: "QuestaoAssunto",
    foreignKey: "assuntoId",
    otherKey: "questaoId",
    as: "Questoes",
  });

  // Relacionamento entre Assunto e Subassunto
  Assunto.hasMany(models.Subassunto, {
    through: "AssuntoSubassunto",
    foreignKey: "assuntoId",
    otherKey: "subassuntoId",
    as: "Subassuntos",
  });
};

module.exports = Assunto;
