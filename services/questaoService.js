const { raw } = require('express');
const { Questao, ConteudoQuestao, ConteudoResposta, Resposta, Assunto, Subassunto, Materia } = require('../models');
const { Sequelize, Op } = require('sequelize');

async function selectRandomQuestions(filters) {
  const {
    materias,
    assuntos,
    subassuntos,
    tipo_resposta,
    nivel_dificuldade,
    fonte,
    semImagem,
    comGabarito,
    quantidade
  } = filters;

  const where = { status: 'aprovada', ativo: true };
  const include = [];

  if (tipo_resposta) where.tipo_resposta = tipo_resposta;
  if (nivel_dificuldade) where.nivel_dificuldade = nivel_dificuldade;
  if (fonte) where.fonte = Array.isArray(fonte) ? { [Op.in]: fonte } : fonte;

  let idsSemImagem = null;
  if (semImagem === true || semImagem === 'true') {
    const questoesSemImagem = await Questao.findAll({
      attributes: ['id'],
      include: [{
        model: ConteudoQuestao,
        as: 'conteudos_questoes',
        where: { tipo_conteudo: 'imagem' },
        required: false
      }],
      where: Sequelize.literal(`NOT EXISTS (
                SELECT 1 FROM conteudos_questoes cq
                WHERE cq.questao_id = \`Questao\`.\`id\` AND cq.tipo_conteudo = 'imagem'
            )`),
      raw: true
    });

    idsSemImagem = questoesSemImagem.map(q => q.id);
    if (idsSemImagem.length === 0) return [];
    where.id = { [Op.in]: idsSemImagem };
  }

  let assuntoMateriaIds = [];
  if (materias?.length) {
    const assuntosRel = await Assunto.findAll({
      include: [{
        model: Materia,
        as: 'materias',
        where: { id: materias },
        through: { attributes: [] }
      }],
      attributes: ['id']
    });
    assuntoMateriaIds = assuntosRel.map(a => a.id);
  }

  if (assuntos?.length || subassuntos?.length || assuntoMateriaIds.length > 0) {
    const subQuery = await Questao.findAll({
      attributes: ['id'],
      include: [
        {
          model: Assunto,
          as: 'assuntos',
          attributes: [],
          through: { attributes: [] },
          where: (assuntos?.length || assuntoMateriaIds.length > 0) ? {
            id: { [Op.in]: [...(assuntos || []), ...assuntoMateriaIds] }
          } : undefined,
          required: false
        },
        {
          model: Subassunto,
          as: 'subassuntos',
          attributes: [],
          through: { attributes: [] },
          where: subassuntos?.length ? { id: { [Op.in]: subassuntos } } : undefined,
          required: false
        }
      ],
      where: {
        [Op.or]: [
          assuntos?.length || assuntoMateriaIds.length > 0 ? { '$assuntos.id$': { [Op.not]: null } } : null,
          subassuntos?.length ? { '$subassuntos.id$': { [Op.not]: null } } : null
        ].filter(Boolean)
      },
      raw: true
    });

    if (subQuery.length > 0) {
      const idsSubQuery = [...new Set(subQuery.map(q => q.id))];

      if (where.id) {
        const idsAtuais = where.id[Op.in] || [];
        const intersecao = idsAtuais.filter(id => idsSubQuery.includes(id));
        where.id = { [Op.in]: intersecao };
      } else {
        where.id = { [Op.in]: idsSubQuery };
      }
    } else {
      return [];
    }
  }

  const limite = quantidade === undefined ? 10 : Number(quantidade);
  if (!Number.isSafeInteger(limite) || limite < 1) {
    throw Object.assign(new Error('Informe uma quantidade inteira e positiva.'), { status: 400 });
  }
  const questoesIds = await Questao.findAll({
    attributes: ['id'],
    where,
    order: Sequelize.literal('RAND()'),
    limit: limite,
    raw: true
  });

  const idsSelecionados = questoesIds.map(q => q.id);
  if (idsSelecionados.length === 0) return [];

  include.push({
    model: ConteudoQuestao,
    as: "conteudos_questoes",
    required: false,
    attributes: ['id', 'tipo_conteudo', 'texto', 'descricao', 'caminho', 'hash', 'tamanho', 'ordem'],
    separate: true,
    order: [['ordem', 'ASC']]
  });

  include.push({ model: Assunto, as: "assuntos", through: { attributes: [] }, required: false });
  include.push({ model: Subassunto, as: "subassuntos", through: { attributes: [] }, required: false });

  if (comGabarito === true || comGabarito === 'true') {
    include.push({
      model: Resposta,
      as: "respostas",
      required: false,
      include: [{ model: ConteudoResposta, as: "conteudos_respostas", separate: true, order: [['ordem', 'ASC']] }]
    });
  }

  const questoes = await Questao.findAll({
    where: { id: idsSelecionados, status: 'aprovada', ativo: true },
    include
  });

  const porId = new Map(questoes.map(questao => [String(questao.id), questao]));
  return idsSelecionados.map(id => porId.get(String(id))).filter(Boolean);
}

async function countQuestions(filters) {
  const {
    materias,
    assuntos,
    subassuntos,
    tipo_resposta,
    nivel_dificuldade,
    fonte,
    semImagem
  } = filters;

  // Filtros básicos
  const where = { status: 'aprovada', ativo: true };
  if (tipo_resposta) where.tipo_resposta = tipo_resposta;
  if (nivel_dificuldade) where.nivel_dificuldade = nivel_dificuldade;
  if (fonte) where.fonte = Array.isArray(fonte) ? { [Op.in]: fonte } : fonte;

  // Filtro de imagens
  if (semImagem === true || semImagem === 'true') {
    where.id = {
      [Op.notIn]: Sequelize.literal(`(
                SELECT DISTINCT \`questao_id\`
                FROM \`conteudos_questoes\`
                WHERE \`tipo_conteudo\` = 'imagem'
            )`)
    };
  }

  // IDs de assuntos vinculados às matérias
  let assuntoMateriaIds = [];
  if (materias?.length) {
    const assuntosRel = await Assunto.findAll({
      include: [{
        model: Materia,
        as: 'materias',
        where: { id: materias },
        through: { attributes: [] }
      }],
      attributes: ['id']
    });
    assuntoMateriaIds = assuntosRel.map(a => a.id);
  }

  // Subquery para questões que atendem aos critérios de assuntos/subassuntos
  if (assuntos?.length || subassuntos?.length || assuntoMateriaIds.length > 0) {
    const subQuery = await Questao.findAll({
      attributes: ['id'],
      include: [
        {
          model: Assunto,
          as: 'assuntos',
          attributes: [],
          through: { attributes: [] },
          where: (assuntos?.length || assuntoMateriaIds.length > 0) ? {
            id: {
              [Op.in]: [...(assuntos || []), ...assuntoMateriaIds]
            }
          } : undefined,
          required: false
        },
        {
          model: Subassunto,
          as: 'subassuntos',
          attributes: [],
          through: { attributes: [] },
          where: subassuntos?.length ? {
            id: {
              [Op.in]: subassuntos
            }
          } : undefined,
          required: false
        }
      ],
      where: {
        [Op.or]: [
          assuntos?.length || assuntoMateriaIds.length > 0 ? { '$assuntos.id$': { [Op.not]: null } } : null,
          subassuntos?.length ? { '$subassuntos.id$': { [Op.not]: null } } : null
        ].filter(Boolean)
      },
      raw: true
    });

    if (subQuery.length > 0) {
      where.id = {
        ...(where.id || {}),
        [Op.in]: subQuery.map(q => q.id)
      };
    } else {
      // Se não encontrou nenhuma questão com os filtros de assunto/subassunto
      return 0;
    }
  }

  // Contagem final
  const total = await Questao.count({
    where,
    distinct: true
  });

  return total;
}

module.exports = { selectRandomQuestions, countQuestions };
