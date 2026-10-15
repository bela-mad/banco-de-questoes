const { prepararClassificacao } = require('../services/classificacaoSubmissao');
const { NotificacaoSubmissao: N, Submissao, Questao, sequelize } = require('../models');
const service = require('../services/adminQuestaoService');
const email = require('../services/emailSubmissao');
module.exports = {
  async reenviar(req, res, next) {
    try {
      const id = service.validarId(req.params.id);
      const n = await sequelize.transaction(async transaction => {
        const s = await Submissao.findByPk(id, { transaction, lock: transaction.LOCK.UPDATE });
        if (!s) throw service.erro('Submissão não encontrada.', 404);
        const existing = await N.findOne({ where: { submissao_id: id }, order: [['id', 'DESC']], transaction });
        if (existing) return existing;
        const q = await Questao.findByPk(s.questao_id, { transaction });
        if (!q || !['aprovada', 'rejeitada', 'ajustes_solicitados'].includes(q.status)) throw service.erro('Esta questão ainda não foi revisada.', 409);
        return N.create({
          submissao_id: id, decisao: q.status, parecer: s.parecer,
          ajustes: Array.isArray(s.ajustes) ? s.ajustes.join('\n') : (s.ajustes || '')
        }, { transaction });
      });
      res.json(await email.enviar(n.id));
    } catch (e) { next(e); }
  },
  async obter(req, res, next) {
    try {
      res.set('Cache-Control', 'no-store');
      const { n, s, q } = await email.obterCorrecao(req.get('X-Correction-Token'));
      const detalhe = service.detalhe(await service.buscarQuestao(q.id), true);
      res.json({ ...detalhe, ajustes: n.ajustes, nome: s.nome, email: s.email });
    } catch (e) { next(e); }
  },
  async corrigir(req, res, next) {
    try {
      await sequelize.transaction(async transaction => {
        const { n, s, q } = await email.obterCorrecao(req.get('X-Correction-Token'), transaction);
        const atual = await service.buscarQuestao(q.id, transaction);
        const formulario = await prepararClassificacao(req.body, transaction);
        const dados = await service.validarFormulario(formulario, atual, transaction, true);
        await service.salvarQuestao(dados, q, transaction);
        await q.update({ status: 'pendente', ativo: false }, { transaction });
        await s.update({ observacoes: service.texto(req.body.observacoes, 'Observações', false, 10000) }, { transaction });
        await n.update({ token_hash: null, expira_em: null }, { transaction });
      });
      res.json({ mensagem: 'Correção enviada. A questão será analisada novamente.' });
    } catch (e) { next(e); }
  },
};
