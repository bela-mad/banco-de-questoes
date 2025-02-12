'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('assuntos', [
        {
            nome: 'Grafos',
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            nome: 'Métodos de Prova',
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            nome: 'Indução Matemática',
            createdAt: new Date(),
            updatedAt: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('assuntos', null, {})
};
