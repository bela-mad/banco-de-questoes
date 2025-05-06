const { Questao, ConteudoQuestao, ConteudoResposta, Resposta, Assunto, Subassunto, Materia, Sequelize, Op } = require('../models');

async function selectRandomQuestions(filters) {
    const {
        materias,
        assuntos,
        subassuntos,
        tipo_resposta,
        nivel_dificuldade,
        comImagem,
        comGabarito,
        quantidade
    } = filters;

    const where = {};
    const include = [];

    if (tipo_resposta) where.tipo_resposta = tipo_resposta;
    if (nivel_dificuldade) where.nivel_dificuldade = nivel_dificuldade;

    // Conteúdos da questão (enunciado)
    include.push({
        model: ConteudoQuestao,
        as: "conteudos_questoes",
        required: false, 
        attributes: ['id', 'tipo_conteudo', 'texto', 'descricao', 'caminho', 'hash', 'tamanho', 'ordem'],
        order: [['ordem', 'ASC']]
    });

    // Nesse caso, são filtradas as questões que não possuem algum conteúdo do tipo imagem no seu enunciado
    if (comImagem === false) {
        where['$conteudos_questoes.tipo_conteudo$'] = { [Op.ne]: 'imagem' };
    }

    // Assuntos e matérias
    const assuntoInclude = {
        model: Assunto,
        as: "assuntos",
        through: { attributes: [] },
        required: !!(assuntos?.length || materias?.length)
    };

    if (assuntos?.length) {
        assuntoInclude.where = { id: assuntos };
    }

    if (materias?.length) {
        assuntoInclude.include = [{
            model: Materia,
            as: "materias",
            where: { id: materias },
            through: { attributes: [] },
            required: true
        }];
    }

    include.push(assuntoInclude);

    // Subassuntos
    if (subassuntos?.length) {
        include.push({
            model: Subassunto,
            as: "subassuntos",
            where: { id: subassuntos },
            through: { attributes: [] },
            required: true
        });
    }

    // Respostas e conteúdos das respostas
    if (comGabarito === true) {
        include.push({
            model: Resposta,
            as: "respostas",
            through: { attributes: ['correta'] },
            include: [
                {
                    model: ConteudoResposta,
                    as: "conteudos_respostas"
                }
            ]
        });
    }

    const questoes = await Questao.findAll({
        where,
        include,
        order: Sequelize.literal('RANDOM()'),
        limit: quantidade >= 20 ? 20 : quantidade
    });

    return questoes;
}

module.exports = { selectRandomQuestions };
