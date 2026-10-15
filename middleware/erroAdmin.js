module.exports = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  const validacao = ['SequelizeValidationError', 'SequelizeForeignKeyConstraintError', 'MulterError'].includes(error.name);
  const conflito = [1020, 1205, 1213].includes(error.original?.errno);
  const status = conflito ? 409 : error.status || (validacao ? 400 : 500);
  if (status === 500) console.error('Erro na administração:', error.message);
  if (error.name === 'SequelizeValidationError') {
    const labels = { nome: 'Nome', fonte: 'Fonte', texto: 'Texto', descricao: 'Descrição da imagem', materia_id: 'Matéria', tipo_resposta: 'Tipo de questão', nivel_dificuldade: 'Dificuldade', ordem: 'Ordem do conteúdo' };
    const campos = [...new Set((error.errors || []).map(item => labels[item.path] || 'Campo informado'))];
    return res.status(400).json({ mensagem: campos.length ? `Confira: ${campos.join(', ')}. Preencha os valores e respeite os limites indicados.` : 'Confira os campos preenchidos e os limites indicados antes de enviar.' });
  }
  if (error.name === 'SequelizeForeignKeyConstraintError') return res.status(400).json({ mensagem: 'Uma opção selecionada não está mais disponível. Atualize a classificação e tente novamente.' });
  res.status(status).json({
    mensagem: status === 500 ? 'Erro interno ao processar solicitação.'
      : conflito ? 'O registro foi alterado por outra operação. Atualize e tente novamente.'
        : error.name === 'MulterError' ? 'Envie apenas uma imagem PNG, JPEG ou WebP de até 5 MB.'
          : validacao ? 'Dados inválidos.' : error.message
  });
};
