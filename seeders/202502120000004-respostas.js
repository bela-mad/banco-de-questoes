'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('respostas', [

        {
            texto: 'x = 2',
            tipo_resposta: 'discursiva',
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            texto: '2x',
            tipo_resposta: 'objetiva',
            createdAt: new Date(),
            updatedAt: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('respostas', null, {})
};
