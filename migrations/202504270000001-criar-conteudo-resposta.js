'use strict';

module.exports = {
  up: async (queryInterface, DataTypes) => queryInterface.createTable('conteudos_respostas', {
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
      type: DataTypes.BIGINT,
      allowNull: true, // Para "imagem"
    },
    ordem: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    created_at: {
      allowNull: false,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      allowNull: false,
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    deleted_at: {
      allowNull: true,
      type: DataTypes.DATE,
    },
  }),

  down: async (queryInterface) => {
    await queryInterface.dropTable('conteudos_respostas');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_conteudos_respostas_tipo_conteudo";');
  },
};