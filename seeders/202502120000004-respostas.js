'use strict';

module.exports = {
  up: async (queryInterface) => queryInterface.bulkInsert('respostas', [

    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      tipo_resposta: 'objetiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      tipo_resposta: 'objetiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    {
      tipo_resposta: 'objetiva',
      created_at: new Date(),
      updated_at: new Date()
    }
  ]),

  down: async (queryInterface) => queryInterface.bulkDelete('respostas', null, {})
};
