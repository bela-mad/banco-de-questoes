'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('respostas', [

        {
            texto: 'x = 2',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            texto: '2x',
            tipo_resposta: 'objetiva',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('respostas', null, {})
};
