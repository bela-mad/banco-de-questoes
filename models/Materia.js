module.exports = (sequelize, DataTypes) => {
  const Materia = sequelize.define(
    "Materia",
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
      tableName: "materias",
      timestamps: true,
      underscored: true,
    }
  );

  // Relacionamento entre Matéria e Assunto
  Materia.associate = (models) => {
    Materia.belongsToMany(models.Assunto, {
      through: "MateriaAssunto",
      foreignKey: "materiaId",
      otherKey: "assuntoId",
      as: "Assuntos",
    });
  };

  return Materia;
};