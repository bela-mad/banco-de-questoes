'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('assuntos', [
        // 1
        {
            id: 1,
            nome: 'UML',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 2
        {
            id: 2,
            nome: 'Concorrência',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 3
        {
            id: 3,
            nome: 'Consultas SQL',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 4
        {
            id: 4,
            nome: 'Modelagem Relacional',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 5
        {
            id: 5,
            nome: 'Transações',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 6
        {
            id: 6,
            nome: 'Análise Semântica',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 7
        {
            id: 7,
            nome: 'Análise Sintática',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 8
        {
            id: 8,
            nome: 'Representação Intermediária',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 9
        {
            id: 9,
            nome: 'Processamento de Imagens',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 10
        {
            id: 10,
            nome: 'Técnicas de Renderização',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 11
        {
            id: 11,
            nome: 'Paradigmas de Programação',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 12
        {
            id: 12,
            nome: 'Gerência de Configuração',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 14
        {
            id: 14,
            nome: 'Processo de Software',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 15
        {
            id: 15,
            nome: 'Qualidade de Software',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 16
        {
            id: 16,
            nome: 'Requisitos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 17
        {
            id: 17,
            nome: 'Reutilização',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 18
        {
            id: 18,
            nome: 'Algoritmos de Busca',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 19
        {
            id: 19,
            nome: 'Algoritmos de Ordenação',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 20
        {
            id: 20,
            nome: 'Árvores',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 21
        {
            id: 21,
            nome: 'Funções Hash',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 22
        {
            id: 22,
            nome: 'Listas Encadeadas',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 23
        {
            id: 23,
            nome: 'Pilha',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 24
        {
            id: 24,
            nome: 'Estruturas Lineares',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 25
        {
            id: 25,
            nome: 'Grafos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 26
        {
            id: 26,
            nome: 'Indução Matemática',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 27
        {
            id: 27,
            nome: 'Métodos de Demonstração',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 28
        {
            id: 28,
            nome: 'Recorrência',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 29
        {
            id: 29,
            nome: 'Algoritmo Genético',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 30
        {
            id: 30,
            nome: 'Sistemas Especialistas',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 31
        {
            id: 31,
            nome: 'Lógica Fuzzy',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 32
        {
            id: 32,
            nome: 'Árvores de Decisão',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 33
        {
            id: 33,
            nome: 'Redes Neurais',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 34
        {
            id: 34,
            nome: 'Aprendizado de Máquina',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 35
        {
            id: 35,
            nome: 'Estruturas de Repetição',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 36
        {
            id: 36,
            nome: 'Operadores e Ponteiros',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 37
        {
            id: 37,
            nome: 'Programação Orientada a Objetos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 38
        {
            id: 38,
            nome: 'Subprogramas',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 39
        {
            id: 39,
            nome: 'Tipos de Dados',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 40
        {
            id: 40,
            nome: 'Álgebra Booleana',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 41
        {
            id: 41,
            nome: 'Circuitos Combinacionais',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 42
        {
            id: 42,
            nome: 'Circuitos Lógicos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 44
        {
            id: 44,
            nome: 'Contraexemplo',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 45
        {
            id: 45,
            nome: 'Equivalências Lógicas',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 47
        {
            id: 47,
            nome: 'Raciocínio Lógico',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 48
        {
            id: 48,
            nome: 'Estrutura dos Dispositivos de Hardware',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 49
        {
            id: 49,
            nome: 'Memória',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 50
        {
            id: 50,
            nome: 'Compressão de Dados',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 51
        {
            id: 51,
            nome: 'Memória Secundária',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 52
        {
            id: 52,
            nome: 'Organização de Arquivos e Dados',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 53
        {
            id: 53,
            nome: 'Análise Assintótica',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 54
        {
            id: 54,
            nome: 'Dispositivos de Rede',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 55
        {
            id: 55,
            nome: 'Protocolo IP',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 56
        {
            id: 56,
            nome: 'Protocolos de Transporte',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 57
        {
            id: 57,
            nome: 'Roteamento',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 58
        {
            id: 58,
            nome: 'Transmissão de Dados',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 59
        {
            id: 59,
            nome: 'Arquitetura de Sistemas',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 60
        {
            id: 60,
            nome: 'Temas Gerais',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 61
        {
            id: 61,
            nome: 'Tipos de Transações',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 62
        {
            id: 62,
            nome: 'Comunicação',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 63
        {
            id: 63,
            nome: 'Concorrência e Sincronização',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 64
        {
            id: 64,
            nome: 'Gerência de Arquivos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 65
        {
            id: 65,
            nome: 'Sistemas de Arquivos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 66
        {
            id: 66,
            nome: 'Virtualização',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 67
        {
            id: 67,
            nome: 'Gerência de Memória',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 68
        {
            id: 68,
            nome: 'Conversão de Números',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 69
        {
            id: 69,
            nome: 'Autômatos e Computabilidade',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 70
        {
            id: 70,
            nome: 'Decidibilidade',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 74
        {
            id: 74,
            nome: 'Circuitos Elétricos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 75
        {
            id: 75,
            nome: 'Acessibilidade',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 76
        {
            id: 76,
            nome: 'Escalonamento de Processos',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 77
        {
            id: 77,
            nome: 'Privacidade e Proteção de Dados',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 78
        {
            id: 78,
            nome: 'Distribuições de Probabilidade',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 79
        {
            id: 79,
            nome: 'Segurança em Redes',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 80
        {
            id: 80,
            nome: 'Complexidade Computacional',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 81
        {
            id: 81,
            nome: 'Usabilidade',
            created_at: new Date(),
            updated_at: new Date()
        },
        // 82
        {
            id: 82,
            nome: 'Pipeline',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 83,
            nome: 'Lógica e Linguagem Matemática',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 84,
            nome: 'Recursividade',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            id: 85,
            nome: 'Corretude de Algoritmos',
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('assuntos', null, {})
};
