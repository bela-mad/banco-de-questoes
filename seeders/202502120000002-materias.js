'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('materias', [
        {
            nome: 'FMCC',
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            nome: 'Teoria da Computação',
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            nome: 'PAA',
            createdAt: new Date(),
            updatedAt: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('materias', null, {})
};
