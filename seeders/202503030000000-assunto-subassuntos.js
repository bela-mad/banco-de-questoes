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
            subassunto_id: 2,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 2,
            subassunto_id: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 2,
            subassunto_id: 4,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 3,
            subassunto_id: 5,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 3,
            subassunto_id: 6,
            created_at: new Date(),
            updated_at: new Date()
        }
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('assuntos_subassuntos', null, {})
};
