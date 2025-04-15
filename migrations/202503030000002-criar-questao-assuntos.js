'use strict';

module.exports = {
  up: async (queryInterface, DataTypes) => queryInterface.createTable('questoes_assuntos', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    questao_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "questoes",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    assunto_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "assuntos",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    created_at: {
      allowNull: false,
      type: DataTypes.DATE,
    },
    updated_at: {
      allowNull: false,
      type: DataTypes.DATE,
    },
    deleted_at: {
      allowNull: true,
      type: DataTypes.DATE,
    },
  }),

  down: async (queryInterface) => queryInterface.dropTable('questoes_assuntos'),
};
