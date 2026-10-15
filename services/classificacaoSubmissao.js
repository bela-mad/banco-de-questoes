const { Materia, Assunto, Subassunto, MateriaAssunto, AssuntoSubassunto } = require('../models');
const { erro, validarId, texto } = require('./adminQuestaoService');

// Executada na mesma transação da submissão: falhas não deixam cadastros órfãos.
async function resolverClassificacao(dados, transaction) {
  if (!dados || typeof dados !== 'object') throw erro('Formulário inválido.');
  async function resolver(Model, id, novoNome, campo, optional = false) {
    const temId = id !== undefined && id !== null && id !== '';
    const temNome = novoNome !== undefined && novoNome !== null;
    if (temId && temNome) throw erro(`Escolha ${campo} existente ou informe um novo nome.`);
    if (temNome) {
      const nome = texto(novoNome, campo).replace(/\s+/g, ' ');
      if (nome.length < 2) throw erro(`${campo} deve ter ao menos 2 caracteres.`);
      // Reutiliza nomes cadastrados em vez de criar outra opção igual.
      const [registro] = await Model.findOrCreate({ where: { nome }, transaction });
      return registro.id;
    }
    if (!temId && optional) return null;
    const validId = validarId(id);
    if (!await Model.findByPk(validId, { transaction })) throw erro(`${campo} não encontrado.`);
    return validId;
  }
  const materiaId = await resolver(Materia, dados.materiaId, dados.novaMateria, 'Matéria');
  const assuntoId = await resolver(Assunto, dados.assuntoId, dados.novoAssunto, 'Assunto');
  if (dados.novoAssunto != null) {
    await MateriaAssunto.findOrCreate({ where: { materia_id: materiaId, assunto_id: assuntoId }, transaction });
  }
  const subassuntoId = await resolver(Subassunto, dados.subassuntoId, dados.novoSubassunto, 'Subassunto', true);
  if (subassuntoId && dados.novoSubassunto != null) {
    await AssuntoSubassunto.findOrCreate({ where: { assunto_id: assuntoId, subassunto_id: subassuntoId }, transaction });
  }
  return { ...dados, materiaId, assuntoId, subassuntoId };
}
async function prepararClassificacao(dados, transaction) {
  if (!dados || typeof dados !== 'object') throw erro('Formulário inválido.');
  const resultado = { ...dados };
  const proposta = {};
  for (const [idKey, nameKey, Model, campo, optional] of [
    ['materiaId', 'novaMateria', Materia, 'Matéria', false],
    ['assuntoId', 'novoAssunto', Assunto, 'Assunto', false],
    ['subassuntoId', 'novoSubassunto', Subassunto, 'Subassunto', true],
  ]) {
    const id = dados[idKey];
    const novo = dados[nameKey];
    if (novo != null) {
      if (id != null && id !== '') throw erro(`Escolha ${campo} existente ou informe um novo nome.`);
      const nome = texto(novo, campo).replace(/\s+/g, ' ');
      if (nome.length < 2) throw erro(`${campo} deve ter ao menos 2 caracteres.`);
      proposta[nameKey] = nome;
      resultado[idKey] = null;
    } else if (optional && (id == null || id === '')) {
      resultado[idKey] = null;
    } else {
      try { resultado[idKey] = validarId(id); }
      catch { throw erro(`Selecione ${campo.toLowerCase()} existente ou informe um novo nome.`); }
      if (!await Model.findByPk(resultado[idKey], { transaction })) throw erro(`${campo} não encontrado.`);
    }
  }
  if (!resultado.materiaId && resultado.assuntoId) throw erro('Informe um novo assunto para a nova matéria.');
  if (!resultado.assuntoId && resultado.subassuntoId) throw erro('Informe um novo subassunto para o novo assunto.');
  resultado.classificacaoPendente = Object.keys(proposta).length ? proposta : null;
  return resultado;
}
module.exports = { resolverClassificacao, prepararClassificacao };
