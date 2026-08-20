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

function inserirConteudosResposta(doc, resposta) {
    if (!Array.isArray(resposta.conteudos_respostas) || resposta.conteudos_respostas.length === 0) {
        doc.font('CMU-Regular').text('[Conteúdo da resposta não disponível]').moveDown(0.7);
        return;
    }

    [...resposta.conteudos_respostas]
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
                        console.error('Erro ao inserir imagem da resposta:', err);
                    }
                } else {
                    doc.font('CMU-Regular')
                        .text(`[Imagem não encontrada: ${conteudo.descricao || ''}]`)
                        .moveDown(0.7);
                }
            }
        });
}

function inserirGabaritoAposQuestao(doc, questao) {
    doc.moveDown(0.2);
    doc.fontSize(12).font('CMU-Bold').text('Gabarito:');
    doc.moveDown(0.3);

    if (!Array.isArray(questao.respostas) || questao.respostas.length === 0) {
        doc.font('CMU-Regular').text('[Gabarito não disponível]').moveDown(0.7);
        return;
    }

    questao.respostas.forEach((resposta) => inserirConteudosResposta(doc, resposta));
}

function nomesUnicos(registros) {
    if (!Array.isArray(registros)) return [];

    return [...new Set(
        registros
            .map((registro) => registro?.nome?.trim())
            .filter(Boolean)
    )].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

function formatarValorEnum(valor) {
    const rotulos = {
        facil: 'Fácil',
        medio: 'Médio',
        dificil: 'Difícil',
        discursiva: 'Discursiva',
        objetiva: 'Objetiva',
        multipla_escolha: 'Múltipla escolha',
        v_ou_f: 'Verdadeiro ou Falso'
    };

    return rotulos[valor] || valor || 'Não informado';
}

function inserirMetadadosQuestao(doc, questao) {
    const assuntos = nomesUnicos(questao.assuntos);
    const subassuntos = nomesUnicos(questao.subassuntos);
    const materias = nomesUnicos(
        (questao.assuntos || []).flatMap((assunto) => assunto.materias || [])
    );
    const conteudosQuestao = Array.isArray(questao.conteudos_questoes)
        ? questao.conteudos_questoes
        : [];
    const respostas = Array.isArray(questao.respostas) ? questao.respostas : [];
    const imagensQuestao = conteudosQuestao.filter((item) => item.tipo_conteudo === 'imagem').length;
    const imagensRespostas = respostas.reduce((total, resposta) => (
        total + (Array.isArray(resposta.conteudos_respostas)
            ? resposta.conteudos_respostas.filter((item) => item.tipo_conteudo === 'imagem').length
            : 0)
    ), 0);

    const linhas = [
        `ID: ${questao.id ?? 'Não informado'}`,
        `Fonte: ${questao.fonte || 'Não informada'}`,
        `Nível de dificuldade: ${formatarValorEnum(questao.nivel_dificuldade)}`,
        `Tipo de resposta: ${formatarValorEnum(questao.tipo_resposta)}`,
        `Matéria(s): ${materias.join(', ') || 'Não associada'}`,
        `Assunto(s): ${assuntos.join(', ') || 'Não associado'}`,
        `Subassunto(s): ${subassuntos.join(', ') || 'Não associado'}`,
        `Imagens: questão ${imagensQuestao > 0 ? `sim (${imagensQuestao})` : 'não'}; respostas ${imagensRespostas > 0 ? `sim (${imagensRespostas})` : 'não'}`
    ];

    const margemEsquerda = doc.page.margins.left;
    const margemDireita = doc.page.margins.right;
    const largura = doc.page.width - margemEsquerda - margemDireita;
    const padding = 8;
    const larguraTexto = largura - (padding * 2);
    const titulo = 'Informações da questão';
    const texto = linhas.join('\n');

    doc.fontSize(11).font('CMU-Bold');
    const alturaTitulo = doc.heightOfString(titulo, { width: larguraTexto });
    doc.fontSize(10).font('CMU-Regular');
    const alturaTexto = doc.heightOfString(texto, { width: larguraTexto, lineGap: 1 });
    const alturaBloco = padding + alturaTitulo + 4 + alturaTexto + padding;
    const limiteInferior = doc.page.height - doc.page.margins.bottom;

    if (doc.y + alturaBloco > limiteInferior) doc.addPage();

    const x = margemEsquerda;
    const y = doc.y;
    doc.save()
        .roundedRect(x, y, largura, alturaBloco, 4)
        .fillAndStroke('#F3F4F6', '#B8BDC6')
        .restore();
    doc.fillColor('#111827').fontSize(11).font('CMU-Bold')
        .text(titulo, x + padding, y + padding, { width: larguraTexto });
    doc.fontSize(10).font('CMU-Regular')
        .text(texto, x + padding, y + padding + alturaTitulo + 4, {
            width: larguraTexto,
            lineGap: 1
        });
    doc.fillColor('#000000');
    doc.y = y + alturaBloco;
    doc.x = margemEsquerda;
    doc.moveDown(0.6);
}

function gerarPDF(questoes, nomeLista, comGabarito, opcoes = {}) {
    const {
        gabaritoAposCadaQuestao = false,
        exibirMetadadosQuestao = false
    } = opcoes;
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
    const avisoGabarito = gabaritoAposCadaQuestao
        ? '- O gabarito será exibido logo após cada questão;'
        : '- Caso tenha solicitado, o gabarito da lista estará na última página;';
    doc.fontSize(13).font("CMU-Italic").text(avisoGabarito, { align: 'justify' });
    doc.moveDown(0.25);

    // Espaço e alinhamento antes de começar o conteúdo
    doc.moveDown(1);
    doc.x = doc.page.margins.left;

    // Parte de questões
    questoes.forEach((questao, index) => {
        if (exibirMetadadosQuestao) inserirMetadadosQuestao(doc, questao);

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

        if ((comGabarito === true || comGabarito === 'true') && gabaritoAposCadaQuestao) {
            inserirGabaritoAposQuestao(doc, questao);
        }

        doc.moveDown(1);
    });

    // Verifica se a opção de gabarito está ativada
    if ((comGabarito === true || comGabarito === 'true') && !gabaritoAposCadaQuestao) {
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
