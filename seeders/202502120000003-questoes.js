'use strict';

module.exports = {
    up: async (queryInterface) => queryInterface.bulkInsert('questoes', [
        {
            enunciado: 'Assinale a opção que melhor representa os elementos da seguinte sequência dada por: S(1) = 1;  S(n) = 2 * S(n-1) + 1, n > 1.',
            nivel_dificuldade: 'medio',
            tipo_resposta: 'objetiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        {
            enunciado: 'Uma casa possui uma divisão representada pela planta abaixo. É possível uma pessoa sair do cômodo A, terminar no cômodo B e passar por todas as portas da casa exatamente uma única vez? Se sim, apresente um possível trajeto.',
            nivel_dificuldade: 'dificil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
        {
            enunciado: 'Uma casa possui uma divisão representada pela planta abaixo. É possível uma pessoa sair do cômodo A, terminar no cômodo B e passar por todas as portas da casa exatamente uma única vez? Se sim, apresente um possível trajeto.',
            nivel_dificuldade: 'facil',
            tipo_resposta: 'discursiva',
            created_at: new Date(),
            updated_at: new Date(),
        },
    ]),

    down: async (queryInterface) => queryInterface.bulkDelete('questoes', null, {})
};
