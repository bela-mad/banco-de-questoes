'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('subassuntos', [
        {
            nome: 'Prova direta',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Indução Fraca (PIM)',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Erro na prova',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('subassuntos', null, {})
};
