'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('assuntos', [
        {
            nome: 'Grafos',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Métodos de Prova',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Indução Matemática',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('assuntos', null, {})
};
