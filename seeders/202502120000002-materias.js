'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('materias', [
        {
            nome: 'FMCC',
            created_at: new Date(),
            updated_at: new Date()
        }
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('materias', null, {})
};
