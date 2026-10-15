const { gerarHash } = require('./senhaAdmin');

async function alterarSenhaAdmin({ email, senha, confirmacao }, Administrador) {
  const endereco = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(endereco)) throw new Error('Informe um e-mail válido.');
  if (senha !== confirmacao) throw new Error('As senhas não coincidem.');
  const administrador = await Administrador.findOne({ where: { email: endereco } });
  if (!administrador) throw new Error('Administrador não encontrado.');
  const senha_hash = await gerarHash(senha);
  await administrador.update({ senha_hash });
}

module.exports = { alterarSenhaAdmin };
