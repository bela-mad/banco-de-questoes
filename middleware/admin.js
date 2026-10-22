const session = require('express-session');
const SequelizeStore = require('connect-session-sequelize')(session.Store);
const { sequelize, Administrador } = require('../models');
const { validarConfiguracao, criarProtecaoAdmin } = require('../services/segurancaAdmin');

const { producao, sameSite, origens } = validarConfiguracao(process.env);
// A raiz funciona tanto no acesso direto quanto via proxy com prefixo /api.
const cookie = { httpOnly: true, secure: producao, sameSite, path: '/' };
const store = new SequelizeStore({ db: sequelize, table: 'Sessao', modelKey: 'Sessao' });
const sessao = session({
  name: 'admin.sid', secret: process.env.SESSION_SECRET || require('crypto').randomBytes(32).toString('hex'),
  store, resave: false, saveUninitialized: false,
  cookie: { ...cookie, maxAge: 8 * 60 * 60 * 1000 },
});
const protecao = criarProtecaoAdmin({ Administrador, cookie, origens, producao });

module.exports = { sessao, ...protecao, cookie, store };
