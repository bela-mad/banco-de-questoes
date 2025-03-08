'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('assuntos', [
        {
            nome: 'Grafos',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Recorrência',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Máquinas de Turing Determinísticas e Não-determinísticas',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Programação Dinâmica',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('assuntos', null, {})
};
