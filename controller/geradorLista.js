const { selectRandomQuestions } = require('../services/questaoService');
const { gerarPDF } = require('../services/gerarPDF');
const { gerarDOCX } = require('../services/gerarDOCX');
const fs = require('fs');

async function gerarPDFLista(req, res) {
  try {
    const { comGabarito } = req.body;
    const questoes = await selectRandomQuestions(req.body);
    const arquivo = await gerarPDF(questoes, 'lista_questoes.pdf', comGabarito);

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

    // teste
    console.log("Caminho do arquivo gerado:", arquivo);

    if (fs.existsSync(arquivo)) {
      res.download(arquivo, 'lista_questoes.docx', (err) => {
        if (err) {
          console.error("Erro ao enviar o DOCX:", err);
          res.status(500).json({ error: 'Erro ao enviar o DOCX' });
        }
      });
    } else {
      console.error("Arquivo não encontrado no caminho:", arquivo);
      res.status(404).json({ error: 'Arquivo DOCX não encontrado' });
    }
  } catch (err) {
    console.error("Erro ao gerar o DOCX:", err);
    res.status(500).json({ error: 'Erro ao gerar DOCX' });
  }
}

module.exports = {
  gerarPDFLista,
  gerarDOCXLista
};
