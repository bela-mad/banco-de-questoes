'use strict';


module.exports = {
  up: async (queryInterface, Sequelize) => queryInterface.createTable('questoes', {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true
    },
    enunciado: {
      type: Sequelize.STRING,
      allowNull: false
    },
    tipo_resposta: {
      type: Sequelize.ENUM('discursiva', 'objetiva', 'multipla_escolha', 'v_ou_f'),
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

  down: async (queryInterface) => queryInterface.dropTable('questoes')

};
