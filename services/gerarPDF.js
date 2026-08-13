const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { resolverCaminhoImagem } = require('./caminhoImagem');

const TEMP_DIR = path.join(__dirname, '..', 'temp');
if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

function inserirImagemComPaginacao(doc, imagePath) {
    const imagem = doc.openImage(imagePath);
    const margemEsquerda = doc.page.margins.left;
    const margemDireita = doc.page.margins.right;
    const margemSuperior = doc.page.margins.top;
    const margemInferior = doc.page.margins.bottom;
    const larguraDisponivel = doc.page.width - margemEsquerda - margemDireita;
    const alturaMaxima = doc.page.height - margemSuperior - margemInferior;

    const escala = Math.min(
        0.6,
        larguraDisponivel / imagem.width,
        alturaMaxima / imagem.height
    );
    const largura = imagem.width * escala;
    const altura = imagem.height * escala;
    const limiteInferior = doc.page.height - margemInferior;

    if (doc.y + altura > limiteInferior) {
        doc.addPage();
    }

    const x = margemEsquerda;
    const y = doc.y;
    doc.image(imagePath, x, y, { width: largura, height: altura });
    doc.y = y + altura;
    doc.x = margemEsquerda;
}

function gerarPDF(questoes, nomeLista, comGabarito) {
    const doc = new PDFDocument();

    const safeNomeLista = nomeLista
        .replace(/[$%<>:"/\\|?*]+/g, '_')
        .replace(/\s+/g, '_'); // substituição de caracteres inválidos e espaços
    const sufixo = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}`;
    const filePath = path.join(TEMP_DIR, `${safeNomeLista}-${sufixo}.pdf`);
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
    doc.fontSize(18).moveTo(50, 30).font("CMU-Bold").text(`${nomeLista}`, { align: 'center', underline: true });
    doc.moveDown();

    // Avisos
    doc.fontSize(13).font("CMU-Bold").text('Avisos:', { align: 'left' });
    doc.moveDown(0.25);
    doc.fontSize(13).font("CMU-Italic").text('     - A lista foi gerada pelo site Banco de Questões para Computação SimulaComp desenvolvido pela UESC;', { align: 'justify' });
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
                        const imagePath = resolverCaminhoImagem(item.caminho);
                        if (imagePath && fs.existsSync(imagePath)) {
                            try {
                                inserirImagemComPaginacao(doc, imagePath);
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
                                    const imagePath = resolverCaminhoImagem(conteudo.caminho);
                                    if (imagePath && fs.existsSync(imagePath)) {
                                        try {
                                            inserirImagemComPaginacao(doc, imagePath);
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

    return new Promise((resolve, reject) => {
        stream.on('finish', () => resolve(filePath));
        stream.on('error', reject);
    });
}

module.exports = { gerarPDF };
