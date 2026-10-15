// As alternativas aparecem no enunciado; apenas as corretas entram no gabarito.
function prepararQuestoesDocumento(questoes) {
  return questoes.map((registro) => {
    const questao = registro.toJSON ? registro.toJSON() : registro;
    const conteudos = [...(questao.conteudos_questoes || [])].sort((a, b) => a.ordem - b.ordem);
    const respostas = [...(questao.respostas || [])].sort((a, b) => (a.QuestaoResposta?.ordem || 0) - (b.QuestaoResposta?.ordem || 0));
    const alternativas = respostas.filter((item) => item.QuestaoResposta?.alternativa);
    alternativas.forEach((alternativa, index) => {
      conteudos.push({ tipo_conteudo: 'texto', texto: `${String.fromCharCode(65 + index)})` });
      conteudos.push(...[...alternativa.conteudos_respostas].sort((a, b) => a.ordem - b.ordem));
    });
    return {
      ...questao, conteudos_questoes: conteudos.map((item, ordem) => ({ ...item, ordem })),
      respostas: respostas.filter((item) => item.QuestaoResposta?.correta !== false)
    };
  });
}

module.exports = { prepararQuestoesDocumento };
