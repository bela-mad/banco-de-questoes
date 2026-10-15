const { randomBytes, scrypt, timingSafeEqual } = require('crypto');
const { promisify } = require('util');
const scryptAsync = promisify(scrypt);
const opcoes = { N: 65536, r: 8, p: 1, maxmem: 128 * 1024 * 1024 };

async function gerarHash(senha) {
  if (typeof senha !== 'string' || senha.length < 12 || senha.length > 256) {
    throw new Error('A senha deve ter entre 12 e 256 caracteres.');
  }
  const salt = randomBytes(16).toString('hex');
  const hash = await scryptAsync(senha, salt, 64, opcoes);
  return `${salt}:${hash.toString('hex')}`;
}

async function verificarSenha(senha, hashSalvo) {
  if (typeof senha !== 'string' || senha.length > 256) return false;
  const [salt, hash] = hashSalvo.split(':');
  const calculado = await scryptAsync(senha, salt, 64, opcoes);
  const esperado = Buffer.from(hash, 'hex');
  return esperado.length === calculado.length && timingSafeEqual(esperado, calculado);
}

module.exports = { gerarHash, verificarSenha };
