'use strict';

module.exports = {
  up: async (queryInterface, DataTypes) => queryInterface.createTable('questoes', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    enunciado: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    nivel_dificuldade: {
      type: DataTypes.ENUM('facil', 'medio', 'dificil'),
      allowNull: false
    },
    tipo_resposta: {
      type: DataTypes.ENUM('discursiva', 'objetiva', 'multipla_escolha', 'v_ou_f'),
      allowNull: false,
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

  down: async (queryInterface) => queryInterface.dropTable('questoes'),
};
