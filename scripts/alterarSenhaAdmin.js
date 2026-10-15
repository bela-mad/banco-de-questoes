const readline = require('node:readline');
const { Writable } = require('node:stream');

async function executar() {
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new Error('Execute este comando em um terminal interativo.');
  }
  let ocultar = false;
  const output = new Writable({
    write(chunk, encoding, callback) {
      if (!ocultar) process.stdout.write(chunk, encoding);
      callback();
    },
  });
  const terminal = readline.createInterface({ input: process.stdin, output, terminal: true, historySize: 0 });
  const perguntar = (mensagem, segredo = false) => new Promise((resolve, reject) => {
    const cancelar = () => {
      ocultar = false;
      process.stdout.write('\n');
      reject(new Error('Operação cancelada.'));
    };
    terminal.once('close', cancelar);
    process.stdout.write(mensagem);
    ocultar = segredo;
    terminal.question('', (resposta) => {
      terminal.removeListener('close', cancelar);
      ocultar = false;
      if (segredo) process.stdout.write('\n');
      resolve(resposta);
    });
  });
  terminal.on('SIGINT', () => terminal.close());
  let dados;
  try {
    const email = await perguntar('E-mail do administrador: ');
    const senha = await perguntar('Nova senha (12 a 256 caracteres; digitação oculta): ', true);
    const confirmacao = await perguntar('Confirme a nova senha: ', true);
    dados = { email, senha, confirmacao };
  } finally {
    ocultar = false;
    terminal.close();
    output.end();
  }
  require('dotenv').config();
  const { Administrador, sequelize } = require('../models');
  const { alterarSenhaAdmin } = require('../services/alterarSenhaAdmin');
  // Prevent SQL logs from exposing the hash written to the database.
  sequelize.options.logging = false;
  try {
    await alterarSenhaAdmin(dados, Administrador);
    console.log('Senha alterada. As sessões anteriores perderam o acesso. Entre novamente com a nova senha.');
  } finally {
    dados = null;
    await sequelize.close();
  }
}

if (require.main === module) executar().catch((error) => {
  const mensagens = new Set([
    'Execute este comando em um terminal interativo.', 'Operação cancelada.',
    'Informe um e-mail válido.', 'As senhas não coincidem.',
    'Administrador não encontrado.', 'A senha deve ter entre 12 e 256 caracteres.',
  ]);
  console.error(mensagens.has(error.message) ? error.message : 'Não foi possível alterar a senha. Verifique a conexão e as permissões do banco.');
  process.exitCode = 1;
});
