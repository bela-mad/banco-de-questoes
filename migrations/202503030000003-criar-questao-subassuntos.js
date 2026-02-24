'use strict';

module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable('questoes_subassuntos', {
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
      subassunto_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "subassuntos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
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

    await queryInterface.addConstraint('questoes_subassuntos', {
      fields: ['questao_id', 'subassunto_id'],
      type: 'unique',
      name: 'uq_questoes_subassuntos_questao_id_subassunto_id',
    });

    await queryInterface.addIndex('questoes_subassuntos', ['questao_id'], {
      name: 'idx_questoes_subassuntos_questao_id',
    });

    await queryInterface.addIndex('questoes_subassuntos', ['subassunto_id'], {
      name: 'idx_questoes_subassuntos_subassunto_id',
    });
  },

  down: async (queryInterface) => queryInterface.dropTable('questoes_subassuntos'),
};
