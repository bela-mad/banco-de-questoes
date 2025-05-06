'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('questoes_respostas', [
        {
            questao_id: 1,
            resposta_id: 1,
            correta: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 2,
            resposta_id: 2,
            correta: false,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 3,
            resposta_id: 3,
            correta: false,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 4,
            resposta_id: 4,
            correta: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 5,
            resposta_id: 5,
            correta: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 6,
            resposta_id: 6,
            correta: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 7,
            resposta_id: 7,
            correta: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 8,
            resposta_id: 8,
            correta: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 9,
            resposta_id: 9,
            correta: true,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 10,
            resposta_id: 10,
            correta: true,
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes_respostas', null, {})
};
