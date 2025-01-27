'use strict';


module.exports = {
  up: async (queryInterface, Sequelize) => queryInterface.createTable('questao-arquivos', {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true
    },
    questaoId: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "questoes",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    },
    arquivoId: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "arquivos",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    },
    ordem: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    createdAt: {
      allowNull: false,
      type: Sequelize.DATE,
    },
    updatedAt: {
      allowNull: false,
      type: Sequelize.DATE,
    },
    deletedAt: {
      allowNull: true,
      type: Sequelize.DATE,
    },
  }),

  down: async (queryInterface) => queryInterface.dropTable('questao-arquivos')

};
