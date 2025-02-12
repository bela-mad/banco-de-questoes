'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('questoes', [
        {
            enunciado: 'Resolva a equação 2x + 3 = 7.',
            tipo_resposta: 'discursiva',
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            enunciado: 'Qual é a derivada de x²?',
            tipo_resposta: 'objetiva',
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes', null, {})
};
