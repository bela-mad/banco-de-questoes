'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('conteudos_questoes', [
        {
            questao_id: 1,
            tipo_conteudo: 'texto',
            texto: 'Se x for um número positivo, x + 1 também será (faça uma demonstração por contraposição).',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 2,
            tipo_conteudo: 'texto',
            texto: 'O produto dos quadrados de dois inteiros é um quadrado perfeito.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 3,
            tipo_conteudo: 'texto',
            texto: 'Use indução matemática para provar que a proposição 1 + 5 + 9 + ... + (4n – 3) = n(2n – 1) é verdadeira para todo inteiro positivo n.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 4,
            tipo_conteudo: 'texto',
            texto: 'Use indução para provar que o produto de três inteiros positivos consecutivos quaisquer é divisível por 3.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 5,
            tipo_conteudo: 'texto',
            texto: 'Prove que qualquer quantia em selos maior ou igual a 2 centavos pode ser obtida usando-se apenas selos de 2 e de 3 centavos.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 6,
            tipo_conteudo: 'texto',
            texto: 'Uma coleção S de cadeia de caracteres é definida por recorrência por: a e b pertencem a S, e, se x pertencer a S, então xb também pertencerá. Quais das cadeias a seguir pertencem a S?',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 6,
            tipo_conteudo: 'texto',
            texto: 'a) a',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 2,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 6,
            tipo_conteudo: 'texto',
            texto: 'b) ab',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 6,
            tipo_conteudo: 'texto',
            texto: 'c) aba',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 4,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 6,
            tipo_conteudo: 'texto',
            texto: 'd) aaab',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 5,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 6,
            tipo_conteudo: 'texto',
            texto: 'e) bbbbb',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 6,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 7,
            tipo_conteudo: 'texto',
            texto: 'Os primeiros membros da Associação de Pitágoras definiram números poligonais como o número de pontos em determinadas configurações geométricas. Os primeiros números triangulares são 1, 3, 6 e 10:',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 7,
            tipo_conteudo: 'imagem',
            texto: null,
            descricao: 'Recorrência com figuras triangulares',
            caminho: '../public/imagens/recorrencia_triangulo.png',
            hash: null,
            tamanho: 15.8,
            ordem: 2,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 7,
            tipo_conteudo: 'texto',
            texto: 'Encontre e resolva uma relação de recorrência para o n-ésimo número triangular.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 8,
            tipo_conteudo: 'texto',
            texto: 'Escreva os cinco primeiros valores da sequência: S(1) = 10; S(n) = S(n – 1) + 10 para n ≥ 2.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 9,
            tipo_conteudo: 'texto',
            texto: 'Escreva o corpo de uma função recorrente para calcular S(n), em que S é a sequência dada por 1, 3, 9, 27, 81, …',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            questao_id: 10,
            tipo_conteudo: 'texto',
            texto: 'Se um grafo planar simples e conexo tem seis nós, todos de grau 3, em quantas regiões ele divide o plano?',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        }
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('conteudos_questoes', null, {})
};
