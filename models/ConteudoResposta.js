module.exports = (sequelize, DataTypes) => {
    const ConteudoResposta = sequelize.define(
      "ConteudoResposta",
      {
        id: {
          type: DataTypes.BIGINT,
          autoIncrement: true,
          allowNull: false,
          primaryKey: true,
        },
        resposta_id: {
          type: DataTypes.BIGINT,
          allowNull: false,
          references: {
            model: "respostas",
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
        tableName: "conteudos_respostas",
        timestamps: true,
        underscored: true,
      }
    );
  
    // Relacionamento entre Conteúdo Resposta e Resposta
    ConteudoResposta.associate = (models) => {
        ConteudoResposta.belongsTo(models.Resposta, {
        foreignKey: "resposta_id",
        as: "respostas",
      });
    };
  
    return ConteudoResposta;
  };
  