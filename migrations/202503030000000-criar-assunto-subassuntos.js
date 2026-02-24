'use strict';

module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable('assuntos_subassuntos', {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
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

    await queryInterface.addConstraint('assuntos_subassuntos', {
      fields: ['assunto_id', 'subassunto_id'],
      type: 'unique',
      name: 'uq_assuntos_subassuntos_assunto_id_subassunto_id',
    });

    await queryInterface.addIndex('assuntos_subassuntos', ['assunto_id'], {
      name: 'idx_assuntos_subassuntos_assunto_id',
    });

    await queryInterface.addIndex('assuntos_subassuntos', ['subassunto_id'], {
      name: 'idx_assuntos_subassuntos_subassunto_id',
    });
  },

  down: async (queryInterface) => queryInterface.dropTable('assuntos_subassuntos'),
};
