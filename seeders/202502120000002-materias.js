'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('materias', [
        {
            nome: 'FMCC',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Teoria da Computação',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'PAA',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('materias', null, {})
};
