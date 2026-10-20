const { buscarSemelhantes } = require('../services/questoesSemelhantes');
const { resolverClassificacao } = require('../services/classificacaoSubmissao');
const { NotificacaoSubmissao } = require('../models');
const { enviar: enviarAviso } = require('../services/emailSubmissao');
const { correspondeBusca } = require('../services/buscaAdmin');
const { gerarPdfTodasQuestoes } = require('../scripts/gerarPdfTodasQuestoes');
const { unlink } = require('fs/promises');
const { Administrador, Questao, Submissao, sequelize, Sequelize } = require('../models');
const { verificarSenha, gerarHash } = require('../services/senhaAdmin');
const service = require('../services/adminQuestaoService');
const { cookie } = require('../middleware/admin');
const { versaoCredencial } = require('../services/segurancaAdmin');

// Mesmo custo de verificação quando o email não está cadastrado.
const hashAusente = gerarHash(require('crypto').randomBytes(32).toString('hex'));
const transacao = { isolationLevel: Sequelize.Transaction.ISOLATION_LEVELS.READ_COMMITTED };

async function bloquearQuestao(id, transaction) {
  const questao = await Questao.findByPk(service.validarId(id), { transaction, lock: transaction.LOCK.UPDATE });
  if (!questao) throw service.erro('Questão não encontrada.', 404);
  return questao;
}

async function buscarSubmissao(id, transaction) {
  const submissao = await Submissao.findByPk(service.validarId(id), { transaction });
  if (!submissao) throw service.erro('Submissão não encontrada.', 404);
  return submissao;
}

function exigirPendente(questao) {
  if (questao.status !== 'pendente') throw service.erro('Esta submissão já foi revisada.', 409);
}

async function listarSubmissoes() {
  const questoes = await Questao.findAll({ include: service.include, order: [['createdAt', 'DESC'], ['id', 'DESC']] });
  return questoes.filter((item) => item.submissao).map((item) => service.resumo(item, true));
}

module.exports = {
  async login(req, res, next) {
    try {
      const email = service.texto(req.body?.email, 'Email').toLowerCase();
      service.texto(req.body?.senha, 'Senha', true, 256);
      const usuario = await Administrador.findOne({ where: { email } });
      const valida = await verificarSenha(req.body.senha, usuario?.senha_hash || await hashAusente);
      if (!valida || !usuario) return res.status(401).json({ mensagem: 'Email ou senha inválidos.' });
      if (!usuario.ativo) return res.status(403).json({ mensagem: 'Acesso não permitido.' });
      req.session.regenerate((error) => {
        if (error) return next(error);
        req.session.usuarioId = usuario.id;
        req.session.credencial = versaoCredencial(usuario.senha_hash);
        req.session.save((error) => {
          if (error) return next(error);
          res.json({ usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email } });
        });
      });
    } catch (error) { next(error); }
  },

  async me(req, res) { res.json({ usuario: req.usuario }); },

  async logout(req, res, next) {
    req.session.destroy((error) => {
      if (error) return next(error);
      res.clearCookie('admin.sid', cookie);
      res.status(204).end();
    });
  },

  async dashboard(req, res, next) {
    try {
      const questoes = await Questao.findAll({ include: service.include });
      res.json({
        desativadas: questoes.filter((q) => q.status === 'aprovada' && !q.ativo).length, disponiveis: questoes.filter((q) => q.status === 'aprovada' && q.ativo).length, aguardandoAnalise: questoes.filter((q) => q.status === 'pendente' && q.submissao).length, aguardandoCorrecao: questoes.filter((q) => q.status === 'ajustes_solicitados' && q.submissao).length, total: questoes.length, pendentes: questoes.filter((q) => q.status === 'pendente').length,
        aprovadas: questoes.filter((q) => q.status === 'aprovada').length,
        comImagem: questoes.filter((q) => service.resumo(q).temImagem).length,
        ultimasSubmissoes: (await listarSubmissoes()).slice(0, 5)
      });
    } catch (error) { next(error); }
  },

  async relatorio(req, res, next) {
    try {
      if (typeof req.query.ids !== 'string' || !req.query.ids.trim()) {
        throw service.erro('Selecione ao menos uma questão para o relatório.');
      }
      const ids = [...new Set(req.query.ids.split(',').map(id => service.validarId(id.trim())))];
      const { caminho } = await gerarPdfTodasQuestoes({ ids });
      res.download(caminho, 'relatorio-questoes.pdf', (error) => {
        // Cada geração tem arquivo único; remova apenas após terminar o download.
        unlink(caminho).catch(() => { });
        if (error) next(error);
      });
    } catch (error) { next(error); }
  },
  async submissoes(req, res, next) {
    try { res.json(await listarSubmissoes()); } catch (error) { next(error); }
  },

  async semelhantes(req, res, next) {
    try {
      const submissao = await buscarSubmissao(req.params.id);
      const questao = await service.buscarQuestao(submissao.questao_id);
      res.json(await buscarSemelhantes(questao, undefined, { incluirInativas: true }));
    } catch (error) { next(error); }
  },

  async detalheSubmissao(req, res, next) {
    try {
      const submissao = await buscarSubmissao(req.params.id);
      res.json(service.detalhe(await service.buscarQuestao(submissao.questao_id), true));
    } catch (error) { next(error); }
  },

  async editarSubmissao(req, res, next) {
    try {
      const resultado = await sequelize.transaction(transacao, async (transaction) => {
        const submissao = await buscarSubmissao(req.params.id, transaction);
        const questao = await bloquearQuestao(submissao.questao_id, transaction);
        exigirPendente(questao);
        const atual = await service.buscarQuestao(questao.id, transaction);
        const dados = await service.validarFormulario(req.body, atual, transaction);
        await service.salvarQuestao(dados, questao, transaction);
        return service.detalhe(await service.buscarQuestao(questao.id, transaction), true);
      });
      res.json(resultado);
    } catch (error) { next(error); }
  },

  async revisarSubmissao(req, res, next) {
    try {
      const { acao, parecer, ajustes } = req.body || {};
      const status = { aprovar: 'aprovada', solicitar_ajustes: 'ajustes_solicitados', rejeitar: 'rejeitada' };
      if (!Object.hasOwn(status, acao)) throw service.erro('Ação inválida.');
      const parecerValidado = service.texto(parecer, 'Parecer', false, 10000);
      if (ajustes != null && (typeof ajustes !== 'string' && (!Array.isArray(ajustes) || !ajustes.every((item) => typeof item === 'string')))) {
        throw service.erro('Ajustes inválidos.');
      }
      if (JSON.stringify(ajustes || []).length > 10000) throw service.erro('Ajustes muito longos.');
      if (acao === 'rejeitar' && !parecerValidado) throw service.erro('Informe o motivo da rejeição.');
      if (acao === 'solicitar_ajustes' && !(Array.isArray(ajustes) ? ajustes.join(' ').trim() : ajustes?.trim())) throw service.erro('Informe os ajustes solicitados.');
      const resultado = await sequelize.transaction(transacao, async (transaction) => {
        const submissao = await buscarSubmissao(req.params.id, transaction);
        const questao = await bloquearQuestao(submissao.questao_id, transaction);
        exigirPendente(questao);
        if (acao === 'aprovar') {
          const atual = await service.buscarQuestao(questao.id, transaction);
          const formulario = await resolverClassificacao(service.detalhe(atual), transaction);
          const dados = await service.validarFormulario(formulario, atual, transaction);
          await questao.update({ materia_id: dados.materiaId, classificacao_pendente: null }, { transaction });
          await questao.setAssuntos([dados.assuntoId], { transaction });
          await questao.setSubassuntos(dados.subassuntoId ? [dados.subassuntoId] : [], { transaction });
        }
        await submissao.update({ parecer: parecerValidado, ajustes: ajustes || [] }, { transaction });
        await questao.update({ status: status[acao], ativo: acao === 'aprovar' }, { transaction });
        const aviso = await NotificacaoSubmissao.create({
          submissao_id: submissao.id, decisao: status[acao], parecer: parecerValidado,
          ajustes: Array.isArray(ajustes) ? ajustes.join('\n') : (ajustes || '')
        }, { transaction });
        return { avisoId: aviso.id };
      });
      const notificacao = await enviarAviso(resultado.avisoId);
      res.json({ notificacao });
    } catch (error) { next(error); }
  },

  async questoes(req, res, next) {
    try {
      const busca = service.texto(req.query.busca, 'Busca', false).toLocaleLowerCase('pt-BR');
      const todas = await Questao.findAll({ where: { status: 'aprovada' }, include: service.include, order: [['id', 'DESC']] });
      const questoes = todas.filter((questao) => {
        const item = service.detalhe(questao);
        return correspondeBusca(item, busca);
      }).map((questao) => service.resumo(questao));
      res.json({
        total: questoes.length, ativas: questoes.filter((q) => q.ativo).length,
        inativas: questoes.filter((q) => !q.ativo).length, comImagem: questoes.filter((q) => q.temImagem).length, questoes
      });
    } catch (error) { next(error); }
  },

  async detalheQuestao(req, res, next) {
    try { res.json(service.detalhe(await service.buscarQuestao(req.params.id))); } catch (error) { next(error); }
  },

  async editarQuestao(req, res, next) {
    try {
      const resultado = await sequelize.transaction(transacao, async (transaction) => {
        const questao = await bloquearQuestao(req.params.id, transaction);
        if (await Submissao.findOne({ where: { questao_id: questao.id }, transaction })) throw service.erro('Solicite a correção ao autor da submissão.', 403);
        if (['rejeitada', 'ajustes_solicitados'].includes(questao.status)) throw service.erro('Esta submissão já foi revisada.', 409);
        const atual = await service.buscarQuestao(questao.id, transaction);
        const dados = await service.validarFormulario(req.body, atual, transaction);
        await service.salvarQuestao(dados, questao, transaction);
        return service.detalhe(await service.buscarQuestao(questao.id, transaction));
      });
      res.json(resultado);
    } catch (error) { next(error); }
  },

  async statusQuestao(req, res, next) {
    try {
      if (typeof req.body?.ativo !== 'boolean') throw service.erro('Informe se a questão deve ficar ativa ou inativa.');
      const resultado = await sequelize.transaction(transacao, async (transaction) => {
        const questao = await bloquearQuestao(req.params.id, transaction);
        if (req.body.ativo && questao.status !== 'aprovada') throw service.erro('Apenas questões aprovadas podem ser ativadas.', 409);
        if (req.body.ativo && !questao.ativo && req.body.confirmarSemelhantes !== true) {
          const atual = await service.buscarQuestao(questao.id, transaction);
          const semelhantes = await buscarSemelhantes(atual, transaction);
          if (semelhantes.length) return { codigo: 'QUESTOES_SEMELHANTES', semelhantes };
        }
        await questao.update({ ativo: req.body.ativo }, { transaction });
        return service.detalhe(await service.buscarQuestao(questao.id, transaction));
      });
      if (resultado.codigo === 'QUESTOES_SEMELHANTES') {
        return res.status(409).json({ ...resultado, mensagem: 'Existem questões ativas semelhantes. Compare o conteúdo antes de confirmar a ativação.' });
      }
      res.json(resultado);
    } catch (error) { next(error); }
  },
};
