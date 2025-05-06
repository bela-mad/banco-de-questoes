'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('subassuntos', [
        {
            nome: 'Prova pela contrapositiva',
            created_at: new Date(),
            updated_at: new Date()
        },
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
            nome: 'Indução forte (PIC)',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Conceitos',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            nome: 'Recorrência',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('subassuntos', null, {})
};
