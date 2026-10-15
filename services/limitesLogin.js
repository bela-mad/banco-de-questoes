const { createHash } = require('node:crypto');
const { rateLimit } = require('express-rate-limit');

function responderLimite(req, res) {
  const segundos = Math.max(1, Math.ceil((Number(req.rateLimit?.resetTime) - Date.now()) / 1000) || 900);
  res.set('Retry-After', String(segundos));
  res.status(429).json({ mensagem: `Muitas tentativas de acesso. Tente novamente em ${Math.ceil(segundos / 60)} minuto(s).` });
}

function criarLimitesLogin({ windowMs = 15 * 60 * 1000, limiteIp = 10, limiteConta = 20 } = {}) {
  const comum = { windowMs, standardHeaders: 'draft-8', legacyHeaders: false, skipSuccessfulRequests: true, handler: responderLimite };
  return [
    rateLimit({ ...comum, limit: limiteIp }),
    rateLimit({
      ...comum, limit: limiteConta, keyGenerator: (req) => {
        const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        return createHash('sha256').update(email).digest('hex');
      }
    }),
  ];
}

module.exports = { criarLimitesLogin };
