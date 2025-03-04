'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('questoes_arquivos', [
        {
            questao_id: 1,
            arquivo_id: 1,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date(),
        },
        {
            questao_id: 1,
            arquivo_id: 2,
            ordem: 2,
            created_at: new Date(),
            updated_at: new Date(),
        },
        {
            questao_id: 2,
            arquivo_id: 2,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date(),
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes_arquivos', null, {})
};
