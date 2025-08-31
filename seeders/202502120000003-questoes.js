// 'use strict';

// module.exports = {
//     up: async (queryInterface) => queryInterface.bulkInsert('questoes', [
//         // Exemplo de estrutura de Questão
//         // {
//         //     nivel_dificuldade: 'facil',
//         //     tipo_resposta: 'objetiva',
//         //     created_at: new Date(),
//         //     updated_at: new Date(),
//         // },
//     ], {}),

//     down: async (queryInterface) => queryInterface.bulkDelete('questoes', null, {})
// };

'use strict';

module.exports = {
  up: async (queryInterface) => {
    const questoes = [];

    if (questoes.length > 0) {
      await queryInterface.bulkInsert('questoes', questoes, {});
    }
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('questoes', null, {});
  }
};
