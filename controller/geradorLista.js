const { selectRandomQuestions } = require('../services/questaoService');
const { gerarPDF } = require('../services/gerarPDF');
const { gerarDOCX } = require('../services/gerarDOCX');
const fs = require('fs');
const path = require('path');

async function gerarPDFLista(req, res) {
  try {

    const questoes = await selectRandomQuestions(req.body);
    const arquivo = await gerarPDF(questoes);

    // teste
    console.log("Caminho do arquivo gerado:", arquivo);

    if (fs.existsSync(arquivo)) {
      res.download(arquivo, 'lista_questoes.pdf', (err) => {
        if (err) {
          console.error("Erro ao enviar o PDF:", err);
          res.status(500).json({ error: 'Erro ao enviar o PDF' });
        }
      });
    } else {
      console.error("Arquivo não encontrado no caminho:", arquivo);
      res.status(404).json({ error: 'Arquivo PDF não encontrado' });
    }
  } catch (err) {
    console.error("Erro ao gerar o PDF:", err);
    res.status(500).json({ error: 'Erro ao gerar PDF' });
  }
}

async function gerarDOCXLista(req, res) {
  try {
    const questoes = await selectRandomQuestions(req.body);
    const arquivo = await gerarDOCX(questoes);
    res.download(arquivo, 'lista_questoes.docx');
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao gerar DOCX' });
  }
}

module.exports = {
  gerarPDFLista,
  gerarDOCXLista
};
