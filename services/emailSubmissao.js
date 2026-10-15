const crypto = require('crypto');
const nodemailer = require('nodemailer');
const { NotificacaoSubmissao: N, Submissao, Questao, sequelize } = require('../models');
const { hashToken, linkCorrecao, mensagem } = require('./mensagemSubmissao');
const falha = (message, status = 400) => Object.assign(new Error(message), { status });
const resumoEmail = n => n ? ({ id: n.id, estado: n.estado, erro: n.erro, enviadoEm: n.enviado_em, expiraEm: n.expira_em }) : null;

async function enviar(id) {
  const tentativa = crypto.randomUUID();
  const claim = await sequelize.transaction(async transaction => {
    const n = await N.findByPk(id, { transaction, lock: transaction.LOCK.UPDATE });
    if (!n) throw falha('Aviso não encontrado.', 404);
    const s = await Submissao.findByPk(n.submissao_id, { transaction });
    const q = await Questao.findByPk(s.questao_id, { transaction });
    const ultimo = await N.findOne({ where: { submissao_id: s.id }, order: [['id', 'DESC']], transaction });
    if (String(ultimo.id) !== String(n.id) || q.status !== n.decisao) throw falha('A decisão mudou. Atualize a página.', 409);
    if (n.estado === 'enviando' && Date.now() - new Date(n.tentativa_em).getTime() < 120000) throw falha('O envio já está em andamento. Aguarde.', 409);
    const token = n.decisao === 'ajustes_solicitados' ? crypto.randomBytes(32).toString('hex') : null;
    await n.update({
      estado: 'enviando', erro: null, tentativa_id: tentativa, tentativa_em: new Date(),
      token_hash: token ? hashToken(token) : null, expira_em: token ? new Date(Date.now() + 7 * 86400000) : null
    }, { transaction });
    return { n: n.get({ plain: true }), s: s.get({ plain: true }), token };
  });
  let transport;
  try {
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD || !process.env.SMTP_FROM) throw new Error('SMTP ausente');
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true', requireTLS: process.env.SMTP_SECURE !== 'true',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
      connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000
    });
    const msg = mensagem(claim.n, claim.s.nome, claim.token ? linkCorrecao(claim.token) : null);
    const info = await transport.sendMail({ from: process.env.SMTP_FROM, to: claim.s.email, ...msg });
    if (!info.accepted?.length || info.rejected?.length) throw new Error('Destinatário não aceito');
    await N.update({ estado: 'enviado', enviado_em: new Date(), erro: null }, { where: { id, tentativa_id: tentativa } });
  } catch {
    // Não armazena credenciais, token ou resposta SMTP com dados pessoais.
    await N.update({ estado: 'falha', erro: 'Não foi possível enviar. Verifique a configuração SMTP e tente novamente.' }, { where: { id, tentativa_id: tentativa } });
  } finally { transport?.close(); }
  return resumoEmail(await N.findByPk(id));
}

async function obterCorrecao(token, transaction) {
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) throw falha('Link inválido, expirado ou já utilizado.', 410);
  const options = transaction ? { transaction, lock: transaction.LOCK.UPDATE } : {};
  const n = await N.findOne({ where: { token_hash: hashToken(token) }, ...options });
  if (!n || !n.expira_em || new Date(n.expira_em).getTime() <= Date.now()) throw falha('Link inválido, expirado ou já utilizado. Solicite um novo à equipe.', 410);
  const s = await Submissao.findByPk(n.submissao_id, { transaction });
  const q = await Questao.findByPk(s.questao_id, { transaction });
  if (!q || q.status !== 'ajustes_solicitados') throw falha('Esta submissão não está disponível para correção.', 410);
  return { n, s, q };
}
module.exports = { enviar, obterCorrecao, resumoEmail };
