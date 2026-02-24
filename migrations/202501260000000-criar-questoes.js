'use strict';

module.exports = {
  up: async (queryInterface, DataTypes) => queryInterface.createTable('questoes', {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    fonte: {
      type: DataTypes.STRING,
      allowNull: true,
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
    await queryInterface.dropTable('questoes');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_questoes_nivel_dificuldade";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_questoes_tipo_resposta";');
  },
};
