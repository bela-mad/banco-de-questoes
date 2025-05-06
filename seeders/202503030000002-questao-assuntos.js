'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('questoes_assuntos', [
        {
            questao_id: 1,
            assunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 2,
            assunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 3,
            assunto_id: 2,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 4,
            assunto_id: 2,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 5,
            assunto_id: 2,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 6,
            assunto_id: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 7,
            assunto_id: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 8,
            assunto_id: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 9,
            assunto_id: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 10,
            assunto_id: 4,
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes_assuntos', null, {})
};
