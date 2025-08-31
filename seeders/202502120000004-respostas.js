// 'use strict';

// module.exports = {
//   up: async (queryInterface) => queryInterface.bulkInsert('respostas', [
//     // Exemplo de estrutura de Resposta
//     // {
//     //   tipo_resposta: 'discursiva',
//     //   created_at: new Date(),
//     //   updated_at: new Date()
//     // },
//   ]),

//   down: async (queryInterface) => queryInterface.bulkDelete('respostas', null, {})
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
