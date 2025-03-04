'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => queryInterface.bulkInsert('arquivos', [
        {
            nome: 'imagem-equacao.png',
            hash: 'abc123def456',
            tamanho: 1024, // tamanho em KB
            created_at: new Date(),
            updated_at: new Date(),
        },
        {
            nome: 'grafico-funcao.jpeg',
            hash: 'xyz789ghi012',
            tamanho: 2048, // tamanho em KB
            created_at: new Date(),
            updated_at: new Date(),
        },
        {
            nome: 'documento-explicativo.pdf',
            hash: 'lmn345opq678',
            tamanho: 512, // tamanho em KB
            created_at: new Date(),
            updated_at: new Date(),
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('arquivos', null, {})
};
