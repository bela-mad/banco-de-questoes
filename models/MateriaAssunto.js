module.exports = (sequelize, DataTypes) => {
  const MateriaAssunto = sequelize.define(
    "MateriaAssunto",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      materia_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "materias",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      assunto_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "assuntos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
    },
    {
      tableName: "materias_assuntos",
      timestamps: true,
      underscored: true,
    }
  );

  return MateriaAssunto;
};
