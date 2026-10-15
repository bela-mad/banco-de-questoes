const crypto = require('crypto');
const key = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const { CAMINHO_IMAGEM_VALIDO } = require('./caminhoImagem');
function assinatura(caminho, expira) {
  return crypto.createHmac('sha256', key).update(`${caminho}:${expira}`).digest('hex');
}
function acessoImagem(caminho) {
  const expira = Date.now() + 8 * 60 * 60 * 1000;
  return `${assinatura(caminho, expira)}.${expira}`;
}
function acessoValido(caminho, acesso) {
  if (typeof acesso !== 'string') return false;
  const [hash, expira, extra] = acesso.split('.');
  if (extra || !/^[a-f0-9]{64}$/.test(hash || '') || !/^\d+$/.test(expira || '') || Number(expira) <= Date.now()) return false;
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(assinatura(caminho, expira), 'hex'));
}
async function protegerImagem(req, res, next) {
  try {
    const caminho = `imagens${req.path}`;
    if (!CAMINHO_IMAGEM_VALIDO.test(caminho)) return res.sendStatus(404);
    // Links temporários só são entregues no upload, na revisão e na correção autorizada.
    if (acessoValido(caminho, req.query.acesso)) {
      res.set('Cache-Control', 'private, no-store');
      return next();
    }
    const { ConteudoQuestao, ConteudoResposta, Resposta, Questao } = require('../models');
    const where = { status: 'aprovada', ativo: true };
    const enunciado = await ConteudoQuestao.findOne({ where: { caminho }, include: [{ model: Questao, as: 'questoes', where, required: true }] });
    const resposta = enunciado ? null : await ConteudoResposta.findOne({ where: { caminho }, include: [{ model: Resposta, as: 'respostas', required: true, include: [{ model: Questao, as: 'questoes', where, required: true }] }] });
    if (!enunciado && !resposta) { res.set('Cache-Control', 'no-store'); return res.sendStatus(404); }
    next();
  } catch (error) { next(error); }
}
module.exports = { acessoImagem, acessoValido, protegerImagem };
