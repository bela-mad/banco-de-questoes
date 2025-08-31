// 'use strict';

// module.exports = {
//     up: async (queryInterface) => queryInterface.bulkInsert('questoes_respostas', [
//         // Exemplo de estrutura de QuestãoResposta
//         // {
//         //     questao_id: 1,
//         //     resposta_id: 1,
//         //     created_at: new Date(),
//         //     updated_at: new Date()
//         // },
//     ]),

//     down: async (queryInterface) => queryInterface.bulkDelete('questoes_respostas', null, {})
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