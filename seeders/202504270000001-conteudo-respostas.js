// 'use strict';

// module.exports = {
//     up: async (queryInterface) => queryInterface.bulkInsert('conteudos_respostas', [
//         // Exemplo de estrutura de ConteúdoRespostas
//         // {
//         //     resposta_id: 1,
//         //     tipo_conteudo: 'texto',
//         //     texto: 'A contrapositiva é: se x + 1 ≤ 0, então x ≤ 0. Se x + 1 ≤ 0, então x ≤ 1 < 0, logo x < 0 e, portanto, x ≤ 0.',
//         //     descricao: null,
//         //     caminho: null,
//         //     hash: null,
//         //     tamanho: null,
//         //     ordem: 1,
//         //     created_at: new Date(),
//         //     updated_at: new Date()
//         // },
//     ]),

//     down: async (queryInterface) => queryInterface.bulkDelete('conteudos_respostas', null, {})
// };

'use strict';

module.exports = {
    up: async (queryInterface) => {
        const respostas = [];

        if (respostas.length > 0) {
            await queryInterface.bulkInsert('respostas', respostas, {});
        }
    },

    down: async (queryInterface) => {
        await queryInterface.bulkDelete('respostas', null, {});
    }
};