// 'use strict';

// module.exports = {
//     up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('questoes_subassuntos', [
//         // Exemplo de estrutura de QuestãoSubassunto
//         // {
//         //     questao_id: 1,
//         //     subassunto_id: 1,
//         //     created_at: new Date(),
//         //     updated_at: new Date()
//         // },
//     ]),

//     down: async (queryInterface) => queryInterface.bulkDelete('questoes_subassuntos', null, {})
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