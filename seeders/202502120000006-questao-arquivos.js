'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('questoes_arquivos', [
        {
            questao_id: 1, // ID da questão que usa o arquivo
            arquivo_id: 1, // ID do arquivo relacionado
            ordem: 1, // Ordem do arquivo no contexto da questão
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            questao_id: 1,
            arquivo_id: 2,
            ordem: 2,
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            questao_id: 2,
            arquivo_id: 2,
            ordem: 1,
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes_arquivos', null, {})
};
