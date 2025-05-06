'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('questoes_subassuntos', [
        {
            questao_id: 1,
            subassunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 2,
            subassunto_id: 2,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 3,
            subassunto_id: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 4,
            subassunto_id: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 5,
            subassunto_id: 4,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 6,
            subassunto_id: 5,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 7,
            subassunto_id: 6,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 8,
            subassunto_id: 5,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 9,
            subassunto_id: 5,
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes_subassuntos', null, {})
};
