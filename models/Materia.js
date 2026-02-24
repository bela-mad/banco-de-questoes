module.exports = (sequelize, DataTypes) => {
  const Materia = sequelize.define(
    "Materia",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      nome: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "O nome da matéria não pode ser vazio." },
          len: {
            args: [2, 255],
            msg: "O nome da matéria deve ter entre 2 e 255 caracteres."
          }
        },
      },
    },
    {
      tableName: "materias",
      timestamps: true,
      underscored: true,
      paranoid: true,
      hooks: {
        beforeValidate: (materia) => {
          if (materia.nome && typeof materia.nome === "string") {
            materia.nome = materia.nome.trim();
          }
        },
      },
    },
  );

  Materia.associate = (models) => {
    Materia.belongsToMany(models.Assunto, {
      through: models.MateriaAssunto,
      foreignKey: "materia_id",
      otherKey: "assunto_id",
      as: "assuntos",
      onDelete: "CASCADE",
    });
  };

  return Materia;
};
