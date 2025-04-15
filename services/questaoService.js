const { Questao, Assunto, Subassunto, Arquivo, Resposta, Materia, Sequelize } = require('../models');

async function selectRandomQuestions(filters) {
    const {
        materias,
        assuntos,
        subassuntos,
        tipo_resposta,
        nivel_dificuldade,
        comImagem,
        quantidade
    } = filters;

    const where = {};
    const include = [];

    if (tipo_resposta) where.tipo_resposta = tipo_resposta;
    if (nivel_dificuldade) where.nivel_dificuldade = nivel_dificuldade;

    // Filtro por Assuntos
    if (assuntos && assuntos.length > 0) {
        include.push({
            model: Assunto,
            as: "assuntos",
            where: { id: assuntos },
            through: { attributes: [] },
            required: true
        });
    } else {
        include.push({
            model: Assunto,
            as: "assuntos",
            through: { attributes: [] },
            required: false
        });
    }

    // Filtro por Subassuntos
    if (subassuntos && subassuntos.length > 0) {
        include.push({
            model: Subassunto,
            where: { id: subassuntos },
            as: "subassuntos",
            through: { attributes: [] },
            required: true
        });
    }

    // Filtro por Matérias (dentro de Assuntos)
    if (materias && materias.length > 0) {
        include.push = [{
            model: Assunto,
            as: "assuntos",
            through: { attributes: [] },
            required: true,
            include: [{
                model: Materia,
                as: "materias",
                where: { id: materias },
                through: { attributes: [] },
                required: true
            }]
        }];
    }

    // Arquivos
    include.push({
        model: Arquivo,
        as: "arquivos",
        through: { attributes: ['ordem'] },
        required: comImagem === true
    });

    // Respostas
    include.push({
        model: Resposta,
        as: "respostas",
        through: { attributes: ['correta'] },
        required: false
    });

    const questoes = await Questao.findAll({
        where,
        include,
        order: Sequelize.literal('RANDOM()'),
        limit: quantidade >= 20 ? 20 : quantidade
    });

    return questoes;
}

module.exports = { selectRandomQuestions };