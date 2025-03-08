'use strict';

module.exports = {
  up: async (queryInterface, DataTypes) => queryInterface.createTable('questoes_respostas', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    questao_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'questoes',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    resposta_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'respostas',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    correta: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
    nivel_dificuldade: {
      type: DataTypes.ENUM('facil', 'medio', 'dificil'),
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

  down: async (queryInterface) => queryInterface.dropTable('questoes_respostas'),
};
