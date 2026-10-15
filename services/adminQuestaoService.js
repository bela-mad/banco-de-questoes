const fs = require('fs/promises');
const { Questao, ConteudoQuestao, ConteudoResposta, Resposta, QuestaoResposta,
  Materia, Assunto, Subassunto, MateriaAssunto, AssuntoSubassunto, Submissao, NotificacaoSubmissao } = require('../models');
const { resolverCaminhoImagem } = require('./caminhoImagem');

const tipos = { discursiva: 'Discursiva', objetiva: 'Objetiva', multipla_escolha: 'Múltipla Escolha', v_ou_f: 'V ou F' };
const dificuldades = { facil: 'Fácil', medio: 'Médio', dificil: 'Difícil' };

function urlImagem(caminho) {
  return `${(process.env.PUBLIC_API_URL || '').replace(/\/$/, '')}/${caminho}?acesso=${require('./imagensSubmissao').acessoImagem(caminho)}`;
}

function erro(mensagem, status = 400) {
  return Object.assign(new Error(mensagem), { status });
}

function validarId(valor) {
  if (!/^[1-9]\d*$/.test(String(valor)) || !Number.isSafeInteger(Number(valor))) {
    throw erro('ID inválido.');
  }
  return Number(valor);
}

function texto(valor, campo, obrigatorio = true, limite = 255) {
  if (!obrigatorio && (valor === undefined || valor === null || valor === '')) return '';
  if (typeof valor !== 'string' || (obrigatorio && !valor.trim()) || valor.length > limite) {
    throw erro(`${campo} inválido.`);
  }
  return valor.trim();
}

function normalizar(valor, opcoes, campo) {
  const chave = Object.keys(opcoes).find((item) => item === valor || opcoes[item] === valor);
  if (!chave) throw erro(`${campo} inválido.`);
  return chave;
}

async function validarBlocos(blocos, anteriores = []) {
  if (!Array.isArray(blocos) || blocos.length > 100) throw erro('Conteúdo inválido.');
  const ids = new Set();
  const resultado = [];
  for (const [ordem, bloco] of blocos.entries()) {
    if (!bloco || typeof bloco !== 'object') throw erro('Bloco inválido.');
    if (bloco.id != null) {
      const id = validarId(bloco.id);
      if (ids.has(id) || !anteriores.some((item) => Number(item.id) === id)) throw erro('Conteúdo não pertence ao recurso editado.');
      ids.add(id);
    }
    if (bloco.tipo === 'texto') {
      resultado.push({ tipo_conteudo: 'texto', texto: texto(bloco.texto, 'Texto', true, 60000), ordem });
    } else if (bloco.tipo === 'imagem') {
      const base = (process.env.PUBLIC_API_URL || '').replace(/\/$/, '');
      const url = base && typeof bloco.url === 'string' && bloco.url.startsWith(`${base}/`)
        ? bloco.url.slice(base.length) : bloco.url;
      const caminho = typeof url === 'string' ? url.split('?')[0].replace(/^\//, '') : '';
      const arquivo = resolverCaminhoImagem(caminho);
      if (!arquivo || !await fs.stat(arquivo).then((stat) => stat.isFile()).catch(() => false)) {
        throw erro('Imagem inválida ou não encontrada no acervo.');
      }
      resultado.push({ tipo_conteudo: 'imagem', caminho, descricao: texto(bloco.descricao, 'Descrição', false), ordem });
    } else throw erro('Tipo de conteúdo inválido.');
  }
  return resultado;
}

async function validarFormulario(dados, questao, transaction, permitirNovos = false) {
  if (!dados || typeof dados !== 'object') throw erro('Formulário inválido.');
  const proposta = permitirNovos ? dados.classificacaoPendente : null;
  const materiaId = proposta?.novaMateria ? null : validarId(dados.materiaId);
  const assuntoId = proposta?.novoAssunto ? null : validarId(dados.assuntoId);
  const subassuntoId = dados.subassuntoId == null || dados.subassuntoId === '' ? null : validarId(dados.subassuntoId);
  const materia = await Materia.findByPk(materiaId, { transaction });
  const assunto = await Assunto.findByPk(assuntoId, { transaction });
  const vinculo = await MateriaAssunto.findOne({ where: { materia_id: materiaId, assunto_id: assuntoId }, transaction });
  if ((!materia && !proposta?.novaMateria) || (!assunto && !proposta?.novoAssunto) || (materiaId && assuntoId && !vinculo)) throw erro('Assunto não pertence à matéria selecionada.');
  if (subassuntoId) {
    const subassunto = await Subassunto.findByPk(subassuntoId, { transaction });
    const relacao = await AssuntoSubassunto.findOne({ where: { assunto_id: assuntoId, subassunto_id: subassuntoId }, transaction });
    if (!subassunto || !relacao) throw erro('Subassunto não pertence ao assunto selecionado.');
  }
  const tipo = normalizar(dados.tipo, tipos, 'Tipo');
  const dificuldade = normalizar(dados.dificuldade, dificuldades, 'Dificuldade');
  const fonte = texto(dados.fonte, 'Fonte');
  const enunciado = await validarBlocos(dados.enunciado, questao?.conteudos_questoes);
  if (!enunciado.length) throw erro('Preencha o enunciado.');
  const antigas = questao?.respostas || [];
  const resposta = await validarBlocos(dados.resposta || [], antigas.filter((r) => !r.QuestaoResposta.alternativa).flatMap((r) => r.conteudos_respostas));
  const alternativas = dados.alternativas ?? [];
  if (!Array.isArray(alternativas) || alternativas.length > 30) throw erro('Alternativas inválidas.');
  const respostas = [];
  const ids = new Set();
  for (const alternativa of alternativas) {
    if (!alternativa || typeof alternativa.correta !== 'boolean') throw erro('Informe se a alternativa está correta.');
    let anterior;
    if (alternativa.id != null) {
      const id = validarId(alternativa.id);
      anterior = antigas.find((item) => Number(item.id) === id && item.QuestaoResposta.alternativa);
      if (!anterior || ids.has(id)) throw erro('Alternativa não pertence à questão.');
      ids.add(id);
    }
    const conteudos = await validarBlocos(alternativa.conteudo, anterior?.conteudos_respostas);
    if (!conteudos.length) throw erro('Preencha todas as alternativas.');
    respostas.push({ conteudos, correta: alternativa.correta, alternativa: true });
  }
  if (alternativas.length) {
    const corretas = respostas.filter((item) => item.correta).length;
    if (alternativas.length < 2 || !corretas) throw erro('Informe ao menos duas alternativas e uma correta.');
    if (tipo === 'discursiva') throw erro('Questões discursivas devem ter resposta esperada, sem alternativas.');
    if (tipo === 'objetiva' && corretas !== 1) throw erro('Selecione exatamente uma alternativa correta.');
    if (tipo === 'v_ou_f' && (alternativas.length !== 2 || corretas !== 1)) throw erro('V ou F exige duas alternativas e uma correta.');
  }
  // O formulário público também permite informar o gabarito em blocos livres.
  if (!resposta.length && !respostas.length) throw erro('Preencha a resposta esperada ou as alternativas.');
  if (resposta.length) respostas.push({ conteudos: resposta, correta: true, alternativa: false });
  return { materiaId, assuntoId, subassuntoId, tipo, dificuldade, fonte, enunciado, respostas, classificacaoPendente: proposta };
}

const include = [
  { model: ConteudoQuestao, as: 'conteudos_questoes' },
  { model: Assunto, as: 'assuntos', through: { attributes: [] }, include: [{ model: Materia, as: 'materias', through: { attributes: [] } }] },
  { model: Subassunto, as: 'subassuntos', through: { attributes: [] } },
  { model: Resposta, as: 'respostas', include: [{ model: ConteudoResposta, as: 'conteudos_respostas' }] },
  { model: Submissao, as: 'submissao', include: [{ model: NotificacaoSubmissao, as: 'notificacoes' }] },
];

async function buscarQuestao(id, transaction) {
  const questao = await Questao.findByPk(validarId(id), { include, transaction });
  if (!questao) throw erro('Questão não encontrada.', 404);
  return questao;
}

function blocos(conteudos) {
  return [...conteudos].sort((a, b) => a.ordem - b.ordem).map((item) => item.tipo_conteudo === 'texto'
    ? { id: item.id, tipo: 'texto', texto: item.texto }
    : { id: item.id, tipo: 'imagem', url: urlImagem(item.caminho), descricao: item.descricao || '' });
}

function detalhe(questao, submissao = false) {
  const assunto = questao.assuntos[0];
  const materia = assunto?.materias.find((item) => Number(item.id) === Number(questao.materia_id)) || assunto?.materias[0];
  const subassunto = questao.subassuntos[0];
  const envio = questao.submissao;
  const proposta = questao.classificacao_pendente || {};
  const respostas = [...questao.respostas].sort((a, b) => a.QuestaoResposta.ordem - b.QuestaoResposta.ordem || Number(a.id) - Number(b.id));
  const enunciado = blocos(questao.conteudos_questoes);
  const resposta = respostas.filter((item) => !item.QuestaoResposta.alternativa).flatMap((item) => blocos(item.conteudos_respostas));
  const alternativas = respostas.filter((item) => item.QuestaoResposta.alternativa).map((item) => ({
    id: item.id, correta: item.QuestaoResposta.correta, conteudo: blocos(item.conteudos_respostas),
  }));
  return {
    id: submissao ? envio.id : questao.id, questaoId: questao.id,
    codigo: `Q${questao.id}`, previa: enunciado.filter((item) => item.tipo === 'texto').map((item) => item.texto).join(' ').slice(0, 200),
    assunto: proposta.novoAssunto || assunto?.nome || '', materia: proposta.novaMateria || materia?.nome || '', subassunto: proposta.novoSubassunto || subassunto?.nome || '',
    ...proposta,
    materiaId: questao.materia_id || materia?.id || null, assuntoId: assunto?.id || null, subassuntoId: subassunto?.id || null,
    tipo: tipos[questao.tipo_resposta], dificuldade: dificuldades[questao.nivel_dificuldade],
    status: questao.status, ativo: questao.ativo, fonte: questao.fonte,
    dataSubmissao: envio?.createdAt || questao.createdAt,
    autor: envio?.nome || '', email: envio?.email || '',
    observacoes: envio?.observacoes || '', parecer: envio?.parecer || '', ajustes: envio?.ajustes || [],
    temImagem: [...enunciado, ...resposta, ...alternativas.flatMap((item) => item.conteudo)].some((item) => item.tipo === 'imagem'),
    notificacao: submissao ? (() => {
      const n = [...(envio?.notificacoes || [])].sort((a, b) => Number(b.id) - Number(a.id))[0];
      return n ? { estado: n.estado, erro: n.erro, enviadoEm: n.enviado_em, expiraEm: n.expira_em } : null;
    })() : undefined,
    enunciado, resposta, alternativas,
  };
}

function resumo(questao, submissao = false) {
  const item = detalhe(questao, submissao);
  const { id, questaoId, previa, assunto, materia, tipo, dificuldade, status, ativo, temImagem, dataSubmissao, codigo } = item;
  return { id, questaoId, previa, assunto, materia, tipo, dificuldade, status, ativo, temImagem, dataSubmissao, codigo };
}

async function salvarQuestao(dados, questao, transaction) {
  const valores = { classificacao_pendente: dados.classificacaoPendente || null, materia_id: dados.materiaId, tipo_resposta: dados.tipo, nivel_dificuldade: dados.dificuldade, fonte: dados.fonte };
  if (questao) await questao.update(valores, { transaction });
  else questao = await Questao.create({ ...valores, status: 'pendente', ativo: false }, { transaction });
  await questao.setAssuntos(dados.assuntoId ? [dados.assuntoId] : [], { transaction });
  await questao.setSubassuntos(dados.subassuntoId ? [dados.subassuntoId] : [], { transaction });
  await ConteudoQuestao.destroy({ where: { questao_id: questao.id }, transaction });
  for (const conteudo of dados.enunciado) {
    await ConteudoQuestao.create({ ...conteudo, questao_id: questao.id }, { transaction });
  }
  const vinculos = await QuestaoResposta.findAll({ where: { questao_id: questao.id }, transaction });
  await QuestaoResposta.destroy({ where: { questao_id: questao.id }, transaction });
  for (const vinculo of vinculos) {
    if (!await QuestaoResposta.count({ where: { resposta_id: vinculo.resposta_id }, transaction })) {
      await ConteudoResposta.destroy({ where: { resposta_id: vinculo.resposta_id }, transaction });
      await Resposta.destroy({ where: { id: vinculo.resposta_id }, transaction });
    }
  }
  for (const [ordem, item] of dados.respostas.entries()) {
    const resposta = await Resposta.create({ tipo_resposta: dados.tipo }, { transaction });
    await QuestaoResposta.create({ questao_id: questao.id, resposta_id: resposta.id, correta: item.correta, alternativa: item.alternativa, ordem }, { transaction });
    for (const conteudo of item.conteudos) {
      await ConteudoResposta.create({ ...conteudo, resposta_id: resposta.id }, { transaction });
    }
  }
  return questao;
}

module.exports = { erro, texto, validarId, validarFormulario, buscarQuestao, salvarQuestao, detalhe, resumo, include, urlImagem };
