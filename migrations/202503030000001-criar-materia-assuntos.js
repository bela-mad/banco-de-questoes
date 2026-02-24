'use strict';

module.exports = {
  up: async (queryInterface, DataTypes) => {
    await queryInterface.createTable('materias_assuntos', {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      materia_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
        references: {
          model: "materias",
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

    await queryInterface.addConstraint('materias_assuntos', {
      fields: ['materia_id', 'assunto_id'],
      type: 'unique',
      name: 'uq_materias_assuntos_materia_id_assunto_id',
    });

    await queryInterface.addIndex('materias_assuntos', ['materia_id'], {
      name: 'idx_materias_assuntos_materia_id',
    });

    await queryInterface.addIndex('materias_assuntos', ['assunto_id'], {
      name: 'idx_materias_assuntos_assunto_id',
    });
  },

  down: async (queryInterface) => queryInterface.dropTable('materias_assuntos'),
};
