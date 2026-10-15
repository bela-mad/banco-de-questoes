require('dotenv').config();
const { Administrador, sequelize } = require('../models');
const { gerarHash } = require('../services/senhaAdmin');

async function criarAdmin() {
  const { ADMIN_NOME: nome, ADMIN_EMAIL: email, ADMIN_SENHA: senha } = process.env;
  if (!nome?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) {
    throw new Error('Informe ADMIN_NOME, ADMIN_EMAIL e ADMIN_SENHA no ambiente.');
  }
  await Administrador.create({ nome: nome.trim(), email: email.trim().toLowerCase(), senha_hash: await gerarHash(senha) });
  console.log('Administrador criado.');
}

criarAdmin().catch((error) => {
  console.error(error.name === 'SequelizeUniqueConstraintError' ? 'Administrador já cadastrado.' : 'Não foi possível criar o administrador. Verifique os dados e o banco.');
  process.exitCode = 1;
}).finally(() => sequelize.close());
