const { Op } = require('sequelize');
const {
  Questao,
  ConteudoQuestao,
  ConteudoResposta,
  Resposta,
  Assunto,
  Subassunto,
  Materia
} = require('../models');

const TAMANHO_LOTE_PADRAO = 100;

/**
 * Busca todas as questões ativas, em lotes, com o conteúdo necessário para
 * gerar documentos
 */
async function buscarTodasQuestoesParaDocumento({
  incluirRespostas = false,
  ids,
  tamanhoLote = TAMANHO_LOTE_PADRAO
} = {}) {
  const limite = Number.parseInt(tamanhoLote, 10);
  if (!Number.isSafeInteger(limite) || limite < 1 || limite > 500) {
    throw new Error('O tamanho do lote deve ser um inteiro entre 1 e 500.');
  }

  if (ids !== undefined && (!Array.isArray(ids) || ids.length === 0 || ids.some(id => !Number.isSafeInteger(id) || id < 1))) {
    throw Object.assign(new Error('Seleção de questões inválida.'), { status: 400 });
  }

  const questoes = [];
  let ultimoId = 0;

  while (true) {
    const include = [{
      model: ConteudoQuestao,
      as: 'conteudos_questoes',
      separate: true,
      order: [['ordem', 'ASC']],
      required: false
    }, {
      model: Assunto,
      as: 'assuntos',
      through: { attributes: [] },
      required: false,
      include: [{
        model: Materia,
        as: 'materias',
        through: { attributes: [] },
        required: false
      }]
    }, {
      model: Subassunto,
      as: 'subassuntos',
      through: { attributes: [] },
      required: false
    }];

    include.push({
      model: Resposta,
      as: 'respostas',
      through: {
        attributes: ['correta', 'alternativa', 'ordem'],
        ...(incluirRespostas ? {} : { where: { alternativa: true } })
      },
      required: false,
      include: [{
        model: ConteudoResposta,
        as: 'conteudos_respostas',
        separate: true,
        order: [['ordem', 'ASC']],
        required: false
      }]
    });

    const lote = await Questao.findAll({
      where: { id: { [Op.gt]: ultimoId, ...(ids === undefined ? {} : { [Op.in]: ids }) }, status: 'aprovada', ativo: true },
      include,
      order: [['id', 'ASC']],
      limit: limite,
      distinct: true,
      subQuery: true
    });

    if (lote.length === 0) break;

    questoes.push(...lote);
    ultimoId = lote[lote.length - 1].id;

    if (lote.length < limite) break;
  }

  return questoes;
}

module.exports = { buscarTodasQuestoesParaDocumento };
