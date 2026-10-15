const normalizar = (valor) => String(valor ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();

function correspondeBusca(item, busca) {
  const termo = normalizar(busca);
  if (!termo) return true;
  return normalizar([
    item.codigo, item.materia, item.assunto, item.subassunto, item.tipo,
    item.dificuldade, item.fonte, item.temImagem ? 'Sim' : 'Não',
    item.ativo === false ? 'Inativa' : String(item.status || '').replace(/_/g, ' '),
    ...(item.enunciado || []).map(bloco => bloco.texto || bloco.descricao || '')
  ].join(' ')).includes(termo);
}

module.exports = { correspondeBusca };