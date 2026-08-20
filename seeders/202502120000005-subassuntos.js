'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('subassuntos', [
        // 1
        {
            nome: 'Modelo Lógico',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 2
        {
            nome: 'Normalização',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 3
        {
            nome: 'Árvore AVL',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 4
        {
            nome: 'Árvores Binárias de Busca',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 5
        {
            nome: 'Trie',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 6
        {
            nome: 'Algoritmos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 7
        {
            nome: 'Cálculo de Grafos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 8
        {
            nome: 'Conceitos de Grafos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 9
        {
            nome: 'Indução forte (PIC)',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 10
        {
            nome: 'Indução fraca (PIM)',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 11
        {
            nome: 'Prova direta',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 12
        {
            nome: 'Prova pela contrapositiva',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 13
        {
            nome: 'Conceitos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 14
        {
            nome: 'Relação de Recorrência',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 15
        {
            nome: 'Conceitos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 16
        {
            nome: 'Tipos de autômatos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 17
        {
            nome: 'Teoremas de Gödel e Turing',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 18
        {
            nome: 'Resistores e Lei de Ohm',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('subassuntos', null, {})
};
