const path = require('path');
const { sequelize } = require('../models');
const { buscarTodasQuestoesParaDocumento } = require('../services/exportacaoQuestoes');
const { gerarPDF } = require('../services/gerarPDF');

async function gerarPdfTodasQuestoes({ ids } = {}) {
  await sequelize.authenticate();

  const questoes = await buscarTodasQuestoesParaDocumento({
    incluirRespostas: true, ids
  });

  if (questoes.length === 0) {
    throw Object.assign(new Error('Nenhuma questão aprovada e ativa foi encontrada para a seleção.'), { status: 400 });
  }

  if (ids && questoes.length !== new Set(ids).size) {
    throw Object.assign(new Error('Algumas questões selecionadas não estão mais disponíveis. Atualize os filtros e tente novamente.'), { status: 409 });
  }

  console.log(`Gerando PDF com ${questoes.length} questão(ões)...`);
  const caminho = await gerarPDF(
    questoes,
    ids ? 'Relatório de questões selecionadas' : 'Lista com todas as questões',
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
