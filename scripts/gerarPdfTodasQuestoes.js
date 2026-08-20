const path = require('path');
const { sequelize } = require('../models');
const { buscarTodasQuestoesParaDocumento } = require('../services/exportacaoQuestoes');
const { gerarPDF } = require('../services/gerarPDF');

async function gerarPdfTodasQuestoes() {
  await sequelize.authenticate();

  const questoes = await buscarTodasQuestoesParaDocumento({
    incluirRespostas: true
  });

  if (questoes.length === 0) {
    throw new Error('Nenhuma questão ativa foi encontrada no banco de dados.');
  }

  console.log(`Gerando PDF com ${questoes.length} questão(ões)...`);
  const caminho = await gerarPDF(
    questoes,
    'Lista com todas as questões',
    true,
    {
      gabaritoAposCadaQuestao: true,
      exibirMetadadosQuestao: true
    }
  );

  return { caminho: path.resolve(caminho), quantidade: questoes.length };
}

if (require.main === module) {
  gerarPdfTodasQuestoes()
    .then(({ caminho, quantidade }) => {
      console.log(`PDF gerado com sucesso (${quantidade} questões):`);
      console.log(caminho);
    })
    .catch((erro) => {
      console.error('Erro ao gerar o PDF:', erro.message);
      process.exitCode = 1;
    })
    .finally(() => sequelize.close());
}

module.exports = { gerarPdfTodasQuestoes };
