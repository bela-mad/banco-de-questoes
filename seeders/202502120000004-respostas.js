'use strict';

module.exports = {
  up: async (queryInterface) => queryInterface.bulkInsert('respostas', [
    // Resposta da questão 1
    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    // Resposta da questão 2
    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    // Resposta da questão 3
    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    // Resposta da questão 4
    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    // Resposta da questão 5
    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    // Resposta da questão 6 
    {
      tipo_resposta: 'multipla_escolha',
      created_at: new Date(),
      updated_at: new Date()
    },
    // Resposta da questão 7
    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    // Resposta da questão 8
    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    // Resposta da questão 9
    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    },
    // Resposta da questão 10
    {
      tipo_resposta: 'discursiva',
      created_at: new Date(),
      updated_at: new Date()
    }
  ]),

  down: async (queryInterface) => queryInterface.bulkDelete('respostas', null, {})
};
