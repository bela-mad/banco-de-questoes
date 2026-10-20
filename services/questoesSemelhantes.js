const normalizar = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').replace(/[^a-z0-9]+/g, ' ').trim();
function similaridade(a, b) {
  const left = normalizar(a);
  const right = normalizar(b);
  if (left.length < 20 || right.length < 20) return 0;
  if (left === right) return 1;
  const x = left.split(' ');
  const y = right.split(' ');
  if (Math.min(x.length, y.length) < 8 || Math.min(x.length, y.length) / Math.max(x.length, y.length) < 0.65) return 0;
  const pairs = words => new Set(words.slice(0, -1).map((word, index) => `${word} ${words[index + 1]}`));
  const first = pairs(x);
  const second = pairs(y);
  const intersection = [...first].filter(pair => second.has(pair)).length;
  return intersection / (first.size + second.size - intersection);
}
const extrairTexto = contents => [...(contents || [])].sort((a, b) => a.ordem - b.ordem).filter(item => item.tipo_conteudo === 'texto').map(item => item.texto).join(' ');
async function buscarSemelhantes(questao, transaction, { incluirInativas = false } = {}) {
  const { Questao, ConteudoQuestao, Sequelize } = require('../models');
  const texto = extrairTexto(questao.conteudos_questoes);
  if (normalizar(texto).length < 20) return [];
  const candidates = await Questao.findAll({
    attributes: ['id', 'ativo'], where: { status: 'aprovada', ...(incluirInativas ? {} : { ativo: true }), id: { [Sequelize.Op.ne]: questao.id } },
    include: [{ model: ConteudoQuestao, as: 'conteudos_questoes', attributes: ['texto', 'tipo_conteudo', 'ordem'] }], transaction
  });
  return candidates.map(item => {
    const previa = extrairTexto(item.conteudos_questoes);
    return { id: item.id, ativo: Boolean(item.ativo), codigo: `Q${item.id}`, previa: previa.slice(0, 240), similaridade: similaridade(texto, previa) };
  }).filter(item => item.similaridade >= 0.72).sort((a, b) => b.similaridade - a.similaridade).slice(0, 5);
}
module.exports = { similaridade, buscarSemelhantes };
