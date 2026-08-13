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
        validate: {
          notNull: { msg: "O ID da resposta é obrigatório." }
        }
      },
      tipo_conteudo: {
        type: DataTypes.ENUM("texto", "imagem"),
        allowNull: false,
        validate: {
          isIn: {
            args: [["texto", "imagem"]],
            msg: "O tipo de conteúdo deve ser 'texto' ou 'imagem'."
          }
        }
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
        type: DataTypes.BIGINT,
        allowNull: true, // Para "imagem"
      },
      ordem: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: { args: [0], msg: "A ordem não pode ser um valor negativo." }
        }
      },
    },
    {
      tableName: "conteudos_respostas",
      timestamps: true,
      underscored: true,
      validate: {
        conteudoCoerente() {
          if (this.tipo_conteudo === "texto" && (typeof this.texto !== "string" || this.texto.trim().length === 0)) {
            throw new Error("Conteúdo de texto exige um texto não vazio.");
          }
          const caminho = typeof this.caminho === "string" ? this.caminho.replace(/\\/g, "/") : "";
          if (this.tipo_conteudo === "imagem" && !/^imagens\/questoes\/[A-Za-z0-9][A-Za-z0-9._-]*$/.test(caminho)) {
            throw new Error("Conteúdo de imagem exige um caminho válido em imagens/questoes.");
          }
        },
      },
      hooks: {
        beforeValidate: (conteudo) => {
          if (conteudo.texto && typeof conteudo.texto === 'string') {
            conteudo.texto = conteudo.texto.trim();
          }
        },
      },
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
