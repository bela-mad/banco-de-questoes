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
            questao_id: 1,
            subassunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 1,
            subassunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes_subassuntos', null, {})
};
