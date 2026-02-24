module.exports = (sequelize, DataTypes) => {
  const Assunto = sequelize.define(
    "Assunto",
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
          notEmpty: { msg: "O nome do assunto não pode ser vazio." },
          len: {
            args: [2, 255],
            msg: "O nome do assunto deve ter entre 2 e 255 caracteres."
          }
        },
      },
    },
    {
      tableName: "assuntos",
      timestamps: true,
      underscored: true,
      paranoid: true,
      hooks: {
        beforeValidate: (assunto) => {
          if (assunto.nome && typeof assunto.nome === "string") {
            assunto.nome = assunto.nome.trim();
          }
        },
      },
    },
  );

  // Relacionamentos entre outras tabelas
  Assunto.associate = (models) => {
    // Relacionamento entre Assunto e Materia
    Assunto.belongsToMany(models.Materia, {
      through: models.MateriaAssunto,
      foreignKey: "assunto_id",
      otherKey: "materia_id",
      as: "materias",
      onDelete: "CASCADE",
    });

    // Relacionamento entre Assunto e Questao
    Assunto.belongsToMany(models.Questao, {
      through: models.QuestaoAssunto,
      foreignKey: "assunto_id",
      otherKey: "questao_id",
      as: "questoes",
      onDelete: "CASCADE",
    });

    // Relacionamento entre Assunto e Subassunto
    Assunto.belongsToMany(models.Subassunto, {
      through: models.AssuntoSubassunto,
      foreignKey: "assunto_id",
      otherKey: "subassunto_id",
      as: "subassuntos",
      onDelete: "CASCADE",
    });
  };

  return Assunto;
};
