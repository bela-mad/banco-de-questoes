'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('questoes_respostas', [
        {
            questao_id: 1,
            resposta_id: 1,
            correta: true,
            nivel_dificuldade: 'facil',
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            questao_id: 2,
            resposta_id: 2,
            correta: true,
            nivel_dificuldade: 'medio',
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            questao_id: 2,
            resposta_id: 1,
            correta: false,
            nivel_dificuldade: 'medio',
            createdAt: new Date(),
            updatedAt: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes_respostas', null, {})
};
