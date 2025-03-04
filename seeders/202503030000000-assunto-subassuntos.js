'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('assuntos_subassuntos', [
        {
            assunto_id: 1,
            subassunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 1,
            subassunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 1,
            subassunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('assuntos_subassuntos', null, {})
};
