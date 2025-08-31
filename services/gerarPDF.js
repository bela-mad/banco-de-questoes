const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const sizeOf = require('image-size');

function gerarPDF(questoes, nomeLista, comGabarito) {
    const doc = new PDFDocument();

    const safeNomeLista = nomeLista.replace(/[$%<>:"/\\|?*]+/g, '_'); // substituição de caracteres inválidos
    const filePath = path.join(__dirname, '..', 'temp', `${safeNomeLista}.pdf`);
    const cmuRegular = path.join(__dirname, '..', 'fonts', 'cmunrm.ttf');
    const cmuBold = path.join(__dirname, '..', 'fonts', 'cmunbx.ttf');
    const cmuItalic = path.join(__dirname, '..', 'fonts', 'cmunti.ttf');
    // const notoRegular = path.join(__dirname, '..', 'fonts', 'NotoSans-Regular.ttf');
    // const notoBold = path.join(__dirname, '..', 'fonts', 'NotoSans-Bold.ttf');
    // const notoItalic = path.join(__dirname, '..', 'fonts', 'NotoSans-Italic.ttf');

    // Registro das fontes
    doc.registerFont('CMU-Regular', cmuRegular);
    doc.registerFont('CMU-Bold', cmuBold);
    doc.registerFont('CMU-Italic', cmuItalic);
    // doc.registerFont('NotoSans-Regular', notoRegular);
    // doc.registerFont('NotoSans-Bold', notoBold);
    // doc.registerFont('NotoSans-Italic', notoItalic);

    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    doc.font("CMU-Regular");

    // Nome da lista
    doc.fontSize(18).moveTo(50, 30).font("CMU-Bold").text(`${nomeLista}`, { align: 'center', underline: true });
    doc.moveDown();

    // Avisos
    doc.fontSize(13).font("CMU-Bold").text('Avisos:', { align: 'left' });
    doc.moveDown(0.25);
    doc.fontSize(13).font("CMU-Italic").text('     - A lista foi gerada pelo site Banco de Questões para Computação desenvolvido pela UESC;', { align: 'justify' });
    doc.moveDown(0.25);
    doc.fontSize(13).font("CMU-Italic").text('- Caso tenha solicitado, o gabarito da lista estará na última página;', { align: 'justify' });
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
                        const imagePath = path.join(__dirname, '..', item.caminho);
                        if (fs.existsSync(imagePath)) {
                            const pageWidth = doc.page.width;
                            const margin = doc.page.margins.left;
                            try {
                                doc.image(imagePath, {
                                    scale: 0.6,
                                    // x: (pageWidth - margin) / 2,
                                    // y: doc.y
                                })
                                doc.moveDown(0.7);
                            } catch (err) {
                                console.error("Erro ao inserir imagem:", err);
                            }
                        } else {
                            doc.text(`[Imagem não encontrada: ${item.descricao}]`).moveDown(0.7);
                        }
                    }
                });
        } else {
            doc.text('[Conteúdo da questão não disponível]').moveDown();
        }

        doc.moveDown(1);
    });

    // Verifica se a opção de gabarito está ativada
    if (comGabarito === true || comGabarito === 'true') {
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
                    // Na seção de respostas
                    if (Array.isArray(resposta.conteudos_respostas)) {
                        resposta.conteudos_respostas
                            .sort((a, b) => a.ordem - b.ordem)
                            .forEach((conteudo) => {
                                if (conteudo.tipo_conteudo === 'texto' && conteudo.texto) {
                                    doc.font('CMU-Regular').text(conteudo.texto, { align: 'justify' }).moveDown(0.7);
                                } else if (conteudo.tipo_conteudo === 'imagem' && conteudo.caminho) {
                                    const imagePath = path.join(__dirname, '..', conteudo.caminho);
                                    if (fs.existsSync(imagePath)) {
                                        const pageWidth = doc.page.width;
                                        const margin = doc.page.margins.left;
                                        try {
                                            doc.image(imagePath, {
                                                scale: 0.6,
                                                // x: (pageWidth - margin) / 2,
                                                // y: doc.y
                                            })
                                            doc.moveDown(0.7);
                                        } catch (err) {
                                            console.error("Erro ao inserir imagem:", err);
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
