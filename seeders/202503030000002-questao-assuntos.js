// 'use strict';

// module.exports = {
//     up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('questoes_assuntos', [
//         // Exemplo de estrutura de QuestãoAssunto
//         // {
//         //     questao_id: 1,
//         //     assunto_id: 1,
//         //     created_at: new Date(),
//         //     updated_at: new Date()
//         // },
//     ]),

//     down: async (queryInterface) => queryInterface.bulkDelete('questoes_assuntos', null, {})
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