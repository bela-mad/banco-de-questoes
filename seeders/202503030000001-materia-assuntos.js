'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('materias_assuntos', [
        {
            materia_id: 1,
            assunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            materia_id: 1,
            assunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            materia_id: 1,
            assunto_id: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('materias_assuntos', null, {})
};
