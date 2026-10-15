const { createHash } = require('node:crypto');

// Vincula a sessão à credencial atual sem copiar o hash da senha para a sessão.
function versaoCredencial(hash) {
  return createHash('sha256').update(hash).digest('hex');
}

function validarConfiguracao(env) {
  const producao = env.NODE_ENV === 'production';
  if (producao && (!env.SESSION_SECRET || env.SESSION_SECRET.length < 32 || /troque|trocar|exemplo/i.test(env.SESSION_SECRET))) {
    throw new Error('Configure SESSION_SECRET com um segredo aleatório de pelo menos 32 caracteres.');
  }
  const sameSite = env.SESSION_SAME_SITE || 'lax';
  if (!['lax', 'strict', 'none'].includes(sameSite) || (sameSite === 'none' && !producao)) {
    throw new Error('SESSION_SAME_SITE inválido; none exige HTTPS em produção.');
  }
  const origens = (env.CORS_ORIGINS || '').split(',').map((item) => item.trim()).filter(Boolean);
  for (const origem of origens) {
    let url;
    try { url = new URL(origem); } catch { throw new Error('CORS_ORIGINS deve conter origens completas e explícitas.'); }
    if (url.origin !== origem || !['http:', 'https:'].includes(url.protocol) || (producao && url.protocol !== 'https:')) {
      throw new Error('CORS_ORIGINS inválido; em produção use somente origens HTTPS.');
    }
  }
  if (env.TRUST_PROXY !== undefined && !/^\d+$/.test(env.TRUST_PROXY)) {
    throw new Error('TRUST_PROXY deve ser um número inteiro de proxies confiáveis.');
  }
  return { producao, sameSite, origens };
}

function criarProtecaoAdmin({ Administrador, cookie, origens, producao }) {
  const invalidar = (req, res, next) => req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie('admin.sid', cookie);
    res.status(401).json({ mensagem: 'Sessão ausente ou expirada. Entre novamente.' });
  });
  async function exigirAdmin(req, res, next) {
    try {
      if (!req.session.usuarioId) return res.status(401).json({ mensagem: 'Sessão ausente ou expirada.' });
      if (!req.session.cookie.expires || new Date(req.session.cookie.expires).getTime() <= Date.now()) return invalidar(req, res, next);
      const usuario = await Administrador.findByPk(req.session.usuarioId);
      if (!usuario || !usuario.ativo) return invalidar(req, res, next);
      if (req.session.credencial !== versaoCredencial(usuario.senha_hash)) return invalidar(req, res, next);
      req.usuario = { id: usuario.id, nome: usuario.nome, email: usuario.email };
      next();
    } catch (error) { next(error); }
  }
  function exigirHttps(req, res, next) {
    if (producao && !req.secure) return res.status(403).json({ mensagem: 'O acesso administrativo exige HTTPS.' });
    next();
  }
  function validarOrigem(req, res, next) {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    const origem = req.get('origin');
    if (!origem || origem === 'null' || (!origens.includes(origem) && origem !== `${req.protocol}://${req.get('host')}`)) {
      return res.status(403).json({ mensagem: 'Origem não permitida.' });
    }
    // Cabeçalho não simples: formulários externos não conseguem enviá-lo;
    // JavaScript de outra origem depende da autorização do preflight CORS.
    if (req.get('x-admin-request') !== '1') return res.status(403).json({ mensagem: 'Atualize a página e tente novamente.' });
    if (req.path !== '/logout' && !req.is('application/json')) return res.status(400).json({ mensagem: 'Não foi possível processar esta ação. Atualize a página e tente novamente.' });
    next();
  }
  return { exigirAdmin, validarOrigem, exigirHttps };
}

module.exports = { versaoCredencial, validarConfiguracao, criarProtecaoAdmin };
