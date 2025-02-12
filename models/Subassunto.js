const { DataTypes } = require("sequelize");
const database = require("../index");

const Subassunto = database.define(
    "Subassunto",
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
        tableName: "subassuntos",
        timestamps: true,
        underscored: true,
    }
);

// Relacionamentos entre outras tabelas
Subassunto.associate = (models) => {
    // Relacionamento entre Subassunto e Assunto
    Subassunto.belongsToMany(models.Assunto, {
        through: "AssuntoSubassunto",
        foreignKey: "subassuntoId",
        otherKey: "assuntoId",
        as: "Assuntos",
    });
    
    // Relacionamento entre Subassunto e Questao
    Subassunto.belongsToMany(models.Questao, {
        through: "QuestaoSubassunto",
        foreignKey: "subassuntoId",
        otherKey: "questaoId",
        as: "Questoes",
    });
};

module.exports = Subassunto;
