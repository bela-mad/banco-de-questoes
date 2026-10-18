'use strict';

const vinculos = [];
module.exports = {
  async up(queryInterface) {
    if (vinculos.length) await queryInterface.bulkInsert('questoes_assuntos', vinculos);
  },
  async down(queryInterface) {
    // Remover somente os vínculos pertencentes a este seeder
    for (const { questao_id, assunto_id } of vinculos) {
      await queryInterface.bulkDelete('questoes_assuntos', { questao_id, assunto_id });
    }
  }
};
