'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('questoes', [
        {
            nivel_dificuldade: 'medio',
            tipo_resposta: 'objetiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        {
            nivel_dificuldade: 'dificil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        {
            nivel_dificuldade: 'facil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes', null, {})
};
