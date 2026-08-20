'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('assuntos_subassuntos', [
        // Assunto 4
        {
            assunto_id: 4,
            subassunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 4,
            subassunto_id: 2,
            created_at: new Date(),
            updated_at: new Date()
        },
        // Assunto 20
        {
            assunto_id: 20,
            subassunto_id: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 20,
            subassunto_id: 4,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 20,
            subassunto_id: 5,
            created_at: new Date(),
            updated_at: new Date()
        },
        // Assunto 25
        {
            assunto_id: 25,
            subassunto_id: 6,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 25,
            subassunto_id: 7,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 25,
            subassunto_id: 8,
            created_at: new Date(),
            updated_at: new Date()
        },
        // Assunto 26
        {
            assunto_id: 26,
            subassunto_id: 9,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 26,
            subassunto_id: 10,
            created_at: new Date(),
            updated_at: new Date()
        },
        // Assunto 27
        {
            assunto_id: 27,
            subassunto_id: 11,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 27,
            subassunto_id: 12,
            created_at: new Date(),
            updated_at: new Date()
        },
        // Assunto 28
        {
            assunto_id: 28,
            subassunto_id: 13,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            assunto_id: 28,
            subassunto_id: 14,
            created_at: new Date(),
            updated_at: new Date()
        },
        // Assunto 37
        {
            assunto_id: 37,
            subassunto_id: 15,
            created_at: new Date(),
            updated_at: new Date()
        },
        // Assunto 69
        {
            assunto_id: 69,
            subassunto_id: 16,
            created_at: new Date(),
            updated_at: new Date()
        },
        // Assunto 70
        {
            assunto_id: 70,
            subassunto_id: 17,
            created_at: new Date(),
            updated_at: new Date()
        },
        // Assunto 74
        {
            assunto_id: 74,
            subassunto_id: 18,
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('assuntos_subassuntos', null, {})
};
