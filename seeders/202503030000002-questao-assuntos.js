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
            questao_id: 1,
            assunto_id: 2,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 2,
            assunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes_assuntos', null, {})
};
