const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function gerarPDF(questoes, nomeArquivo = 'lista_questoes.pdf', comGabarito = false) {
  const doc = new PDFDocument();
  const filePath = path.join(__dirname, '..', 'temp', nomeArquivo);
  const cmuRegular = path.join(__dirname, '..', 'fonts', 'cmunrm.ttf');
  const cmuBold = path.join(__dirname, '..', 'fonts', 'cmunbx.ttf');
  const cmuItalic = path.join(__dirname, '..', 'fonts', 'cmunti.ttf');

  // Registro das fontes
  doc.registerFont('CMU-Regular', cmuRegular);
  doc.registerFont('CMU-Bold', cmuBold);
  doc.registerFont('CMU-Italic', cmuItalic);

  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  doc.font("CMU-Regular");

  // Nome da lista
  doc.fontSize(18).moveTo(50, 30).font("CMU-Bold").text('Lista de Questões', { align: 'center', underline: true });
  doc.moveDown();

  // Avisos
  doc.fontSize(13).font(cmuBold).text('Avisos:', { align: 'left' });
  doc.moveDown(0.25);
  doc.fontSize(13).font(cmuItalic).text('     - A lista foi gerada no site Banco de Questões para Computação da UESC;', { align: 'left' });
  doc.moveDown(0.25);
  doc.fontSize(13).font(cmuItalic).text('     - Caso tenha solicitado, o gabarito da lista estará na última página;', { align: 'left' });
  doc.moveDown(0.25);

  // Espaço e alinhamento antes de começar o conteúdo
  doc.moveDown(1);
  doc.x = doc.page.margins.left;

  // Parte de questões
  questoes.forEach((questao, index) => {
    doc.fontSize(12).font("CMU-Bold").text(`${index + 1}. `, { continued: true });

    doc.font("CMU-Regular");
    if (Array.isArray(questao.conteudos_questoes)) {
      questao.conteudos_questoes
        .sort((a, b) => a.ordem - b.ordem)
        .forEach((item) => {
          if (item.tipo_conteudo === 'texto' && item.texto) {
            doc.text(item.texto, { align: 'justify' }).moveDown(0.7);
          } else if (item.tipo_conteudo === 'imagem' && item.caminho) {
            const imagePath = path.join(__dirname, item.caminho);
            if (fs.existsSync(imagePath)) {
              try {
                doc.image(imagePath, { fit: [300, 300] }); // corrigir
              } catch (e) {
                doc.text(`[Erro ao carregar imagem: ${item.descricao}]`).moveDown(0.7);
              }
            } else {
              doc.text(`[Imagem não encontrada: ${item.descricao}]`).moveDown(0.7);
            }
          }
        });
    } else {
      doc.text('[Conteúdo da questão não disponível]').moveDown();
    }
  });

  // Verifica se a opção de gabarito está ativada
  if (comGabarito === true) {

    // Página com gabarito
    doc.addPage();

    // Título
    doc.fontSize(16).text('Gabarito', { align: 'center', underline: true });
    doc.moveDown();

    questoes.forEach((questao, index) => {
      doc.fontSize(12).font("CMU-Bold").text(`${index + 1}. `, { continued: true });

      // Parte de respostas
      if (Array.isArray(questao.respostas) && questao.respostas.length > 0) {
        questao.respostas.forEach((resposta) => {
          if (Array.isArray(resposta.conteudos_respostas)) {
            resposta.conteudos_respostas
              .sort((a, b) => a.ordem - b.ordem)
              .forEach((conteudo) => {
                if (conteudo.tipo_conteudo === 'texto' && conteudo.texto) {
                  doc.font('CMU-Regular').text(conteudo.texto, { align: 'justify' }).moveDown(0.7);
                } else if (conteudo.tipo_conteudo === 'imagem' && conteudo.caminho) {
                  const imagePath = path.join(__dirname, conteudo.caminho);
                  if (fs.existsSync(imagePath)) {
                    try {
                      doc.image(imagePath, { fit: [300, 300], align: 'center' }); // corrigir
                    } catch (e) {
                      doc.text(`[Erro ao carregar imagem: ${conteudo.descricao}]`).moveDown(0.7);
                    }
                  } else {
                    doc.text(`[Imagem não encontrada: ${conteudo.descricao}]`).moveDown(0.7);
                  }
                }
              });
          } else {
            doc.text('[Conteúdo da resposta não disponível]');
          }
          doc.moveDown();
        });
      }
    });
  }
  doc.end();

  return new Promise((resolve) => {
    stream.on('finish', () => resolve(filePath));
  });
}

module.exports = { gerarPDF };
