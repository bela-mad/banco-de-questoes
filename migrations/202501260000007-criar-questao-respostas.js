'use strict';

module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable('questoes_respostas', {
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
          model: 'questoes',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      resposta_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: 'respostas',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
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
    });

    await queryInterface.addConstraint('questoes_respostas', {
      fields: ['questao_id', 'resposta_id'],
      type: 'unique',
      name: 'uq_questoes_respostas_questao_id_resposta_id',
    });

    await queryInterface.addIndex('questoes_respostas', ['questao_id'], {
      name: 'idx_questoes_respostas_questao_id',
    });

    await queryInterface.addIndex('questoes_respostas', ['resposta_id'], {
      name: 'idx_questoes_respostas_resposta_id',
    });
  },

  down: async (queryInterface) => queryInterface.dropTable('questoes_respostas'),
};
