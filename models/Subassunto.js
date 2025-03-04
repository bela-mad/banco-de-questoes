module.exports = (sequelize, DataTypes) => {
    const Subassunto = sequelize.define(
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
            through: models.AssuntoSubassunto,
            foreignKey: "subassunto_id",
            otherKey: "assunto_id",
            as: "Assuntos",
        });

        // Relacionamento entre Subassunto e Questao
        Subassunto.belongsToMany(models.Questao, {
            through: models.QuestaoSubassunto,
            foreignKey: "subassunto_id",
            otherKey: "questao_id",
            as: "Questoes",
        });
    };

    return Subassunto;
};