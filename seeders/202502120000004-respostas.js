'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('respostas', [

        {
            texto: 'Não é possível, pois não há passagem que conecte corretamente os cômodos G, F, H, I e E passando uma única vez por cada um.',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            texto: 'A principal diferença é que o algoritmo de busca em largura irá visitar todos os nós vizinhos em um mesmo nível para que depois prossiga para o próximo nível. Exemplos de aplicações para esse algoritmo são encontrar o caminho mais curto e indicar se um grafo é conexo.',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            texto: '(1, 3, 7, 15,...)',
            tipo_resposta: 'objetiva',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            texto: '(3, 7, 15,...)',
            tipo_resposta: 'objetiva',
            created_at: new Date(),
            updated_at: new Date()
        },
        {
            texto: '(0, 1, 3, 7, 15,...)',
            tipo_resposta: 'objetiva',
            created_at: new Date(),
            updated_at: new Date()
        }
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('respostas', null, {})
};
