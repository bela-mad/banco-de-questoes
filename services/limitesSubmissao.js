const { rateLimit } = require('express-rate-limit');

function responderLimite(req, res, acao) {
  const seconds = Math.max(1, Math.ceil(((req.rateLimit?.resetTime?.getTime() || Date.now() + 900000) - Date.now()) / 1000));
  const minutes = Math.ceil(seconds / 60);
  res.set('Retry-After', String(seconds));
  return res.status(429).json({ mensagem: `Você atingiu o limite para ${acao}. Aguarde cerca de ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'} e tente novamente.`, retryAfterSeconds: seconds });
}
function criarLimite(limit, acao) {
  return rateLimit({
    windowMs: 15 * 60 * 1000, limit, standardHeaders: 'draft-7', legacyHeaders: false,
    handler: (req, res) => responderLimite(req, res, acao)
  });
}
module.exports = { criarLimite, responderLimite };
