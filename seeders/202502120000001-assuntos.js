'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('assuntos', [
        {
            nome: 'Métodos de Demonstração',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Indução Matemática',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Recorrência',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Grafos',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('assuntos', null, {})
};
