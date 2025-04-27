'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('conteudos_respostas', [
        {
            resposta_id: 1,
            tipo_conteudo: 'texto',
            texto: 'edfedafavddvw',
            descricao: null,
            caminho: null,
            hash: null,
            tamanho: null,
            ordem: 1,
            created_at: new Date(),
            updated_at: new Date()
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('conteudos_respostas', null, {})
};
