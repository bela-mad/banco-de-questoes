'use strict';


module.exports = {
  up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('questoes', [
    {
      enunciado: 'Teste 1',
      tipo_resposta: 'discursiva',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]),

  down: async (queryInterface) => queryInterface.bulkDelete('questoes', null, {})
};
