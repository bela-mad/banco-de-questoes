const { DataTypes } = require("sequelize");
const database = require("../index");

const Materia = database.define(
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

module.exports = Materia;
