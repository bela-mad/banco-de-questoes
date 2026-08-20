'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('materias', [
        // 1
        {
            nome: 'Análise dos Sistemas de Informação',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 2
        {
            nome: 'Banco de Dados',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 3
        {
            nome: 'Compiladores',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 4
        {
            nome: 'Computação Gráfica',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 5
        {
            nome: 'Conceitos de Linguagens de Programação',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 6
        {
            nome: 'Engenharia de Software',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 7
        {
            nome: 'Estruturas de Dados',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 8
        {
            nome: 'Fundamentos Matemáticos para Ciência da Computação',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 9
        {
            nome: 'Inteligência Artificial',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 10
        {
            nome: 'Linguagem de Programação',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 11
        {
            nome: 'Lógica Digital',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 12
        {
            nome: 'Lógica para Computação',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 13
        {
            nome: 'Organização e Arquitetura de Computadores',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 14
        {
            nome: 'Organização e Recuperação da Informação',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 15
        {
            nome: 'Projeto e Análise de Algoritmos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 16
        {
            nome: 'Redes de Computadores',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 17
        {
            nome: 'Sistemas Distribuídos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 18
        {
            nome: 'Sistemas Operacionais',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 19
        {
            nome: 'Software Básico',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 20
        {
            nome: 'Teoria da Computação',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 21
        {
            nome: 'Eletrônica',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 22
        {
            nome: 'Interface Homem-Máquina',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 23
        {
            nome: 'Probabilidade e Estatística',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('materias', null, {})
};
