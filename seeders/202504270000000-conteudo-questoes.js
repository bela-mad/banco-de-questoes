// 'use strict';

// module.exports = {
//     up: async (queryInterface) => queryInterface.bulkInsert('conteudos_questoes', [
//         // Exemplo de estrutura de ConteúdoQuestões
//         // {
//         //     questao_id: 1,
//         //     tipo_conteudo: 'texto',
//         //     texto: 'Se x for um número positivo, x + 1 também será (faça uma demonstração por contraposição).',
//         //     descricao: null,
//         //     caminho: null,
//         //     hash: null,
//         //     tamanho: null,
//         //     ordem: 1,
//         //     created_at: new Date(),
//         //     updated_at: new Date()
//         // },
//     ]),

//     down: async (queryInterface) => queryInterface.bulkDelete('conteudos_questoes', null, {})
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