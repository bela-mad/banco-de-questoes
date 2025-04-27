const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function gerarPDF(questoes, nomeArquivo = 'lista_questoes.pdf') {
  const doc = new PDFDocument();
  const filePath = path.join(__dirname, '..', 'temp', nomeArquivo);
  const logoPath = path.join(__dirname, '..', 'public', 'imagens', 'logo-uesc.png');
  const cmuRegular = path.join(__dirname, '..', 'fonts', 'cmunrm.ttf');
  const cmuBold = path.join(__dirname, '..', 'fonts', 'cmunbx.ttf');
  const cmuItalic = path.join(__dirname, '..', 'fonts', 'cmunti.ttf');

  doc.registerFont('CMU-Regular', cmuRegular);
  doc.registerFont('CMU-Bold', cmuBold);
  doc.registerFont('CMU-Italic', cmuItalic);

  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  // CABEÇALHO DA LISTA

  doc.moveTo(50, 30).lineTo(560, 30).stroke();
  doc.moveTo(560, 30).lineTo(560, 140).stroke();
  doc.moveTo(50, 140).lineTo(560, 140).stroke();
  doc.moveTo(50, 30).lineTo(50, 140).stroke();

  // Logo 
  doc.image(logoPath, 75, 40, { width: 70 });

  // Informações do cabeçalho
  doc.font("CMU-Bold")
    .fontSize(16)
    .text("Universidade Estadual de Santa Cruz", 140, 50, { align: "center" });

  doc.font("CMU-Regular")
    .fontSize(12)
    .text("Departamento de Engenharias e Computação", 140, 80, { align: "center" });

  doc.text("Banco de Questões para Computação", 140, 105, { align: "center" });

  // Espaço antes de começar o conteúdo
  doc.moveDown(3);
  doc.x = doc.page.margins.left;

  doc.fontSize(18).text('Lista de Questões', { align: 'center' });
  doc.moveDown();

  questoes.forEach((questao, index) => {
    doc.fontSize(12).text(`${index + 1}. ${questao.enunciado}`, {
      align: 'justify',
    });
    doc.moveDown();

    // Formatação para questões objetivas
    if (questao.tipo_resposta === 'objetiva') {
      questao.respostas?.forEach((resposta, i) => {
        doc.text(`${String.fromCharCode(65 + i)}) ${resposta.texto}`, {
          align: 'justify'
        });
      });
    }

    // Formatação para questões discursivas
    if (questao.tipo_resposta === 'discursiva') {
      doc.text(`${questao.respostas?.[0]?.texto}`, {
        align: 'justify'
      });
    }

    doc.moveDown();
  });

  doc.end();

  return new Promise((resolve) => {
    stream.on('finish', () => resolve(filePath));
  });
}

module.exports = { gerarPDF };
