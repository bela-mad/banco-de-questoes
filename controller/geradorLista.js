const { gerarPDF } = require('../services/gerarPDF');
const { gerarDOCX } = require('../services/gerarDOCX');
const fs = require('fs');
const path = require('path');
const sanitize = require('sanitize-filename');

async function gerarListaMultiFormato(req, res) {
  try {
    let { comGabarito, nomeLista, questoes, formatos, quantidade } = req.body;
    if (!formatos || !Array.isArray(formatos) || formatos.length === 0) {
      return res.status(400).json({ error: 'Nenhum formato selecionado.' });
    }
    if (!questoes || !Array.isArray(questoes) || questoes.length === 0) {
      return res.status(400).json({ error: 'Nenhuma questão selecionada.' });
    }
    nomeLista = sanitize(nomeLista || 'Lista_de_Exercicios');
    if (!quantidade) quantidade = questoes.length;
    const questoesSelecionadas = questoes.slice(0, quantidade);

    // Se for só um formato, envia o arquivo diretamente
    if (formatos.length === 1) {
      if (formatos[0] === 'pdf') {
        const arquivoPDF = await gerarPDF(questoesSelecionadas, nomeLista, comGabarito);
        if (fs.existsSync(arquivoPDF)) {
          res.setHeader('Content-Type', 'application/pdf');
          res.setHeader('Content-Disposition', `attachment; filename="${nomeLista}.pdf"`);
          return fs.createReadStream(arquivoPDF).pipe(res);
        }
      }
      if (formatos[0] === 'docx') {
        const arquivoDOCX = await gerarDOCX(questoesSelecionadas, nomeLista, comGabarito);
        if (fs.existsSync(arquivoDOCX)) {
          res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
          res.setHeader('Content-Disposition', `attachment; filename="${nomeLista}.docx"`);
          return fs.createReadStream(arquivoDOCX).pipe(res);
        }
      }
      return res.status(404).json({ error: 'Arquivo não gerado.' });
    }

    // Se for mais de um formato, envia as URLs
    const downloadUrls = {};
    if (formatos.includes('pdf')) {
      const arquivoPDF = await gerarPDF(questoesSelecionadas, nomeLista, comGabarito);
      if (fs.existsSync(arquivoPDF)) {
        downloadUrls.pdf = `/downloads/${path.basename(arquivoPDF)}`;
      }
    }
    if (formatos.includes('docx')) {
      const arquivoDOCX = await gerarDOCX(questoesSelecionadas, nomeLista, comGabarito);
      if (fs.existsSync(arquivoDOCX)) {
        downloadUrls.docx = `/downloads/${path.basename(arquivoDOCX)}`;
      }
    }
    if (Object.keys(downloadUrls).length === 0) {
      return res.status(404).json({ error: 'Nenhum arquivo gerado.' });
    }
    res.json({ downloadUrls });
  } catch (err) {
    console.error('Erro ao gerar lista:', err);
    res.status(500).json({ error: 'Erro ao gerar lista.' });
  }
}

module.exports = {
  gerarListaMultiFormato
};
