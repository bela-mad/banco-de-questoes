'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('conteudos_respostas', [
        {
            resposta_id: 1,
            tipo_conteudo: 'texto',
            texto: 'A contrapositiva é: se x + 1 ≤ 0, então x ≤ 0. Se x + 1 ≤ 0, então x ≤ 1 < 0, logo x < 0 e, portanto, x ≤ 0.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 2,
            tipo_conteudo: 'texto',
            texto: 'm²n² = (mn)².',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 3,
            tipo_conteudo: 'texto',
            texto: 'Passo básico: P(1): 1 = 1(2(1) – 1), (verdade). Suponha P(k): 1 + 5 + 9 + . . . + (4k – 3) = k(2k – 1). Mostre P(k + 1): 1 + 5 + 9 + . . . + [4(k + 1) – 3] = (k + 1) [2( k + 1) – 1]. Lado esquerdo de P(k + 1) = 1 + 5 + 9 + . . . + [4(k + 1) – 3 ] = 1 + 5 + 9 + . . . + (4k – 3) + [4( k + 1) – 3] = k(2k – 1) + 4(k + 1) – 3 (usando P(k)) = 2k² – k + 4k + 1 = 2k² + 3k + 1 = ( k + 1)(2 k + 1) = ( k + 1) [2( k + 1) – 1] que é o lado direito de P(k + 1).',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 4,
            tipo_conteudo: 'texto',
            texto: 'A afirmação a ser provada é que n(n + 1)( n + 2) é divisível por 3 para n ≥ 1. Passo básico: P(1): 1(1 + 1)(1 + 2) = 6 é divisível por 3, (verdade). Suponha P(k): k(k + 1)( k + 2) = 3 m para algum inteiro m. Mostre P(k + 1): ( k + 1) ( k + 2)( k + 3) é divisível por 3. ( k + 1)( k + 2)( k + 3) = ( k + 1)( k + 2)k + (k + 1)( k + 2)3 = 3 m + (k + 1)( k + 2)3 = 3[ m + (k + 1)( k + 2)].',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 5,
            tipo_conteudo: 'texto',
            texto: 'P(2) e P(3) são verdadeiros por causa das equações 2 = 2 e 3 = 3. Suponha que P(r) é verdadeiro para qualquer r com 2 ≤ r ≤ k e considere P(k + 1). Podemos supor que k + 1 ≥ 4, de modo que ( k + 1) – 2 ≥ 2 e, pela hipótese de indução, pode ser escrito como uma soma de algarismos iguais a 2 ou 3. Somando um 2 adicional, obtemos k + 1 como uma soma de algarismos iguais a 2 ou 3.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 6,
            tipo_conteudo: 'texto',
            texto: 'Alternativas \'a\', \'b\' e \'e\'.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 7,
            tipo_conteudo: 'texto',
            texto: 'A relação de recorrência é P(n) = P(n – 1) + n com P(1) = 1. A solução é P(n) = n(n + 1)/2.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 8,
            tipo_conteudo: 'texto',
            texto: '10, 20, 30, 40 e 50.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 9,
            tipo_conteudo: 'texto',
            texto: 'se n = 1 então',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 9,
            tipo_conteudo: 'texto',
            texto: '    retorne 1',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 2,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 9,
            tipo_conteudo: 'texto',
            texto: 'senão',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 3,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 9,
            tipo_conteudo: 'texto',
            texto: '    retorne 3 * S(n – 1)',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 4,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 9,
            tipo_conteudo: 'texto',
            texto: 'fim do se',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 5,
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            resposta_id: 10,
            tipo_conteudo: 'texto',
            texto: '5.',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('conteudos_respostas', null, {})
};
