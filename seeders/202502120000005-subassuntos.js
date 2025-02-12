'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('subassuntos', [
        {
            nome: 'Prova direta',
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            nome: 'Indução Fraca (PIM)',
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            nome: 'Erro na prova',
            createdAt: new Date(),
            updatedAt: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('subassuntos', null, {})
};
