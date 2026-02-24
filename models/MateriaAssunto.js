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
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "materias",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
        validate: {
          notNull: { msg: "O ID da matéria é obrigatório." }
        }
      },
      assunto_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "assuntos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
        validate: {
          notNull: { msg: "O ID do assunto é obrigatório." }
        }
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
