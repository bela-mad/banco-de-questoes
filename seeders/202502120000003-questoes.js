'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('questoes', [
        {
            enunciado: 'Resolva a equação 2x + 3 = 7.',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        {
            enunciado: 'Qual é a derivada de x²?',
            tipo_resposta: 'objetiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes', null, {})
};
