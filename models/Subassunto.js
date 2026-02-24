module.exports = (sequelize, DataTypes) => {
  const Subassunto = sequelize.define(
    "Subassunto",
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
          notEmpty: { msg: "O nome do subassunto não pode ser vazio." },
          len: {
            args: [2, 255],
            msg: "O nome do subassunto deve ter entre 2 e 255 caracteres."
          }
        },
      },
    },
    {
      tableName: "subassuntos",
      timestamps: true,
      underscored: true,
      paranoid: true,
      hooks: {
        beforeValidate: (subassunto) => {
          if (subassunto.nome && typeof subassunto.nome === 'string') {
            subassunto.nome = subassunto.nome.trim();
          }
        },
      },
    }
  );

  // Relacionamentos entre outras tabelas
  Subassunto.associate = (models) => {
    // Relacionamento entre Subassunto e Assunto
    Subassunto.belongsToMany(models.Assunto, {
      through: models.AssuntoSubassunto,
      foreignKey: "subassunto_id",
      otherKey: "assunto_id",
      as: "assuntos",
      onDelete: "CASCADE",
    });

    // Relacionamento entre Subassunto e Questao
    Subassunto.belongsToMany(models.Questao, {
      through: models.QuestaoSubassunto,
      foreignKey: "subassunto_id",
      otherKey: "questao_id",
      as: "questoes",
      onDelete: "CASCADE",
    });
  };

  return Subassunto;
};