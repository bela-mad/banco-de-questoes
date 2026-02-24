'use strict';

module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable('questoes_assuntos', {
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
      assunto_id: {
        type: DataTypes.BIGINT,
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
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        allowNull: false,
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    });

    await queryInterface.addConstraint('questoes_assuntos', {
      fields: ['questao_id', 'assunto_id'],
      type: 'unique',
      name: 'uq_questoes_assuntos_questao_id_assunto_id',
    });

    await queryInterface.addIndex('questoes_assuntos', ['questao_id'], {
      name: 'idx_questoes_assuntos_questao_id',
    });

    await queryInterface.addIndex('questoes_assuntos', ['assunto_id'], {
      name: 'idx_questoes_assuntos_assunto_id',
    });
  },

  down: async (queryInterface) => queryInterface.dropTable('questoes_assuntos'),
};
