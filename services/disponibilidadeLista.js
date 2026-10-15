async function carregarDisponibilidade(models = require('../models')) {
  const { Questao, Assunto, Subassunto, Materia, ConteudoQuestao } = models;
  const rows = await Questao.findAll({
    where: { status: 'aprovada' },
    attributes: ['id', 'ativo', 'tipo_resposta', 'nivel_dificuldade', 'fonte'],
    include: [
      {
        model: Assunto, as: 'assuntos', attributes: ['id'], through: { attributes: [] }, required: false,
        include: [{ model: Materia, as: 'materias', attributes: ['id'], through: { attributes: [] }, required: false }]
      },
      { model: Subassunto, as: 'subassuntos', attributes: ['id'], through: { attributes: [] }, required: false },
      { model: ConteudoQuestao, as: 'conteudos_questoes', attributes: ['tipo_conteudo'], separate: true },
    ],
  });
  return {
    fontes: [...new Set(rows.map(q => q.fonte).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
    questoes: rows.filter(q => q.ativo).map(q => ({
      materias: [...new Set(q.assuntos.flatMap(a => a.materias.map(m => String(m.id))))],
      assuntos: q.assuntos.map(a => String(a.id)),
      subassuntos: q.subassuntos.map(s => String(s.id)),
      tipo_resposta: q.tipo_resposta, nivel_dificuldade: q.nivel_dificuldade, fonte: q.fonte,
      temImagem: q.conteudos_questoes.some(c => c.tipo_conteudo === 'imagem'),
    })),
  };
}

module.exports = { carregarDisponibilidade };
