'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('subassuntos', [
        // 1
        {
            id: 1,
            nome: 'Modelo Lógico',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 2
        {
            id: 2,
            nome: 'Normalização',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 3
        {
            id: 3,
            nome: 'Árvore AVL',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 4
        {
            id: 4,
            nome: 'Árvores Binárias de Busca',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 5
        {
            id: 5,
            nome: 'Trie',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 6
        {
            id: 6,
            nome: 'Algoritmos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 7
        {
            id: 7,
            nome: 'Cálculo de grafos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 8
        {
            id: 8,
            nome: 'Conceitos e propriedades',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 9
        {
            id: 9,
            nome: 'Indução forte (PIC)',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 10
        {
            id: 10,
            nome: 'Indução fraca (PIM)',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 11
        {
            id: 11,
            nome: 'Prova direta e por exaustão',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 12
        {
            id: 12,
            nome: 'Prova pela contrapositiva',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 13
        {
            id: 13,
            nome: 'Conceitos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 14
        {
            id: 14,
            nome: 'Relações de recorrência',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 15
        {
            id: 15,
            nome: 'Conceitos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 16
        {
            id: 16,
            nome: 'Tipos de autômatos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 17
        {
            id: 17,
            nome: 'Teoremas de Gödel e Turing',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 18
        {
            id: 18,
            nome: 'Resistores e Lei de Ohm',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 19,
            nome: 'Lógica proposicional',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 20,
            nome: 'Quantificadores e predicados',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 21,
            nome: 'Regras de inferência',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 22,
            nome: 'Prova por contradição ou absurdo',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 23,
            nome: 'Contraexemplos e erros em demonstrações',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 24,
            nome: 'Aplicações da indução',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 25,
            nome: 'Definições e funções recursivas',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 26,
            nome: 'Sequências e estruturas recursivas',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 27,
            nome: 'Aplicações da recursividade',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 28,
            nome: 'Resolução de recorrências',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 29,
            nome: 'Fórmula fechada e aplicações',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 30,
            nome: 'Invariantes e especificação',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 31,
            nome: 'Algoritmos iterativos',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 32,
            nome: 'Algoritmos recursivos',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 33,
            nome: 'Caminhos, conectividade e árvores',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('subassuntos', null, {})
};
