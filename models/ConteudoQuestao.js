module.exports = (sequelize, DataTypes) => {
    const ConteudoQuestao = sequelize.define(
      "ConteudoQuestao",
      {
        id: {
          type: DataTypes.BIGINT,
          autoIncrement: true,
          allowNull: false,
          primaryKey: true,
        },
        questao_id: {
          type: DataTypes.BIGINT,
          allowNull: false,
          references: {
            model: "questoes",
            key: "id",
          },
          onUpdate: "CASCADE",
          onDelete: "CASCADE",
        },
        tipo_conteudo: {
          type: DataTypes.ENUM("texto", "imagem"),
          allowNull: false,
        },
        texto: {
          type: DataTypes.TEXT,
          allowNull: true, // Para "texto"
        },
        descricao: {
          type: DataTypes.STRING,
          allowNull: true, // Para "imagem"
        },
        caminho: {
          type: DataTypes.STRING,
          allowNull: true, // Para "imagem"
        },
        hash: {
          type: DataTypes.STRING,
          allowNull: true, // Para "imagem"
        },
        tamanho: {
          type: DataTypes.INTEGER,
          allowNull: true, // Para "imagem"
        },
        ordem: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
      },
      {
        tableName: "conteudos_questoes",
        timestamps: true,
        underscored: true,
      }
    );
  
    // Relacionamento entre Conteúdo Questão e Questão
    ConteudoQuestao.associate = (models) => {
      ConteudoQuestao.belongsTo(models.Questao, {
        foreignKey: "questao_id",
        as: "questoes",
      });
    };
  
    return ConteudoQuestao;
  };
  