'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('questoes', [
        // Questão 1
        {
            nivel_dificuldade: 'facil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        // Questão 2
        {
            nivel_dificuldade: 'facil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        // Questão 3
        {
            nivel_dificuldade: 'facil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        // Questão 4
        {
            nivel_dificuldade: 'facil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        // Questão 5
        {
            nivel_dificuldade: 'medio',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        // Questão 6
        {
            nivel_dificuldade: 'medio',
            tipo_resposta: 'multipla_escolha',
            created_at: new Date(),
            updated_at: new Date(),
        },
        // Questão 7
        {
            nivel_dificuldade: 'facil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        // Questão 8
        {
            nivel_dificuldade: 'facil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        // Questão 9
        {
            nivel_dificuldade: 'facil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        // Questão 10
        {
            nivel_dificuldade: 'facil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        }
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes', null, {})
};
