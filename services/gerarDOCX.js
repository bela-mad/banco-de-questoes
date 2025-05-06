const fs = require('fs');
const path = require('path');
const docx = require('docx');
const { Document, Packer, Paragraph, TextRun, Media } = docx;

function gerarDOCX(questoes, nomeArquivo = 'lista_questoes.docx') {
    const filePath = path.join(__dirname, '..', 'temp', nomeArquivo);

    // Criar um novo documento com o campo 'creator' e outras informações
    const doc = new Document({
        creator: "Banco de Questões para Computação", // Configuração do criador do documento
        title: "Lista de Questões",
        description: "Este documento contém a lista de questões do banco de questões da UESC.",
        sections: [
            {
                properties: {},
                children: [],
            }
        ]
    });

    // Título da lista
    doc.addSection({
        children: [
            new Paragraph({
                children: [
                    new TextRun({
                        text: 'Lista de Questões',
                        bold: true,
                        underline: {},
                        size: 36
                    })
                ],
                alignment: docx.AlignmentType.CENTER,
            }),
        ],
    });

    // Avisos
    doc.addSection({
        children: [
            new Paragraph({
                children: [
                    new TextRun({
                        text: 'Avisos:',
                        bold: true,
                        size: 24
                    })
                ],
                alignment: docx.AlignmentType.LEFT,
            }),
            new Paragraph({
                children: [
                    new TextRun({
                        text: '     - A lista foi gerada no site Banco de Questões para Computação da UESC;',
                        size: 20
                    })
                ],
                alignment: docx.AlignmentType.LEFT,
            }),
            new Paragraph({
                children: [
                    new TextRun({
                        text: '     - Caso tenha solicitado, o gabarito da lista estará na última página;',
                        size: 20
                    })
                ],
                alignment: docx.AlignmentType.LEFT,
            }),
        ],
    });

    // Espaço antes de começar as questões
    doc.addSection({
        children: [
            new Paragraph({
                children: [
                    new TextRun(''), // Espaço em branco para separar
                ],
            }),
        ],
    });

    // Adicionando as questões
    questoes.forEach((questao, index) => {
        const questionParagraph = new Paragraph({
            children: [
                new TextRun({
                    text: `${index + 1}. `,
                    bold: true,
                    size: 20
                }),
                new TextRun({
                    text: questao.conteudo || '[Conteúdo da questão não disponível]',
                    size: 20
                })
            ],
            alignment: docx.AlignmentType.LEFT,
        });

        doc.addSection({
            children: [questionParagraph],
        });

        // Se a questão tiver uma imagem
        if (Array.isArray(questao.conteudos_questoes)) {
            questao.conteudos_questoes.forEach((item) => {
                if (item.tipo_conteudo === 'imagem' && item.caminho) {
                    const imagePath = path.join(__dirname, item.caminho);
                    if (fs.existsSync(imagePath)) {
                        doc.addSection({
                            children: [
                                new Paragraph({
                                    children: [
                                        Media.addImage(doc, imagePath),
                                    ],
                                    alignment: docx.AlignmentType.CENTER,
                                }),
                            ],
                        });
                    } else {
                        doc.addSection({
                            children: [
                                new Paragraph({
                                    children: [
                                        new TextRun({
                                            text: `[Imagem não encontrada: ${item.descricao}]`,
                                            size: 20
                                        })
                                    ],
                                    alignment: docx.AlignmentType.LEFT,
                                }),
                            ],
                        });
                    }
                }
            });
        }
    });

    // Página com gabarito
    doc.addSection({
        children: [
            new Paragraph({
                children: [
                    new TextRun({
                        text: 'Gabarito',
                        bold: true,
                        underline: true,
                        size: 36
                    })
                ],
                alignment: docx.AlignmentType.CENTER,
            }),
        ],
    });

    questoes.forEach((questao, index) => {
        const answerParagraph = new Paragraph({
            children: [
                new TextRun({
                    text: `${index + 1}. `,
                    bold: true,
                    size: 20
                }),
                new TextRun({
                    text: questao.resposta || '[Conteúdo da resposta não disponível]',
                    size: 20
                })
            ],
            alignment: docx.AlignmentType.LEFT,
        });

        doc.addSection({
            children: [answerParagraph],
        });

        // Se a resposta tiver uma imagem
        if (Array.isArray(questao.respostas)) {
            questao.respostas.forEach((resposta) => {
                if (Array.isArray(resposta.conteudos_respostas)) {
                    resposta.conteudos_respostas.forEach((conteudo) => {
                        if (conteudo.tipo_conteudo === 'imagem' && conteudo.caminho) {
                            const imagePath = path.join(__dirname, conteudo.caminho);
                            if (fs.existsSync(imagePath)) {
                                doc.addSection({
                                    children: [
                                        new Paragraph({
                                            children: [
                                                Media.addImage(doc, imagePath),
                                            ],
                                            alignment: docx.AlignmentType.CENTER,
                                        }),
                                    ],
                                });
                            } else {
                                doc.addSection({
                                    children: [
                                        new Paragraph({
                                            children: [
                                                new TextRun({
                                                    text: `[Imagem não encontrada: ${conteudo.descricao}]`,
                                                    size: 20
                                                })
                                            ],
                                            alignment: docx.AlignmentType.LEFT,
                                        }),
                                    ],
                                });
                            }
                        }
                    });
                }
            });
        }
    });

    // Gerando o arquivo DOCX
    Packer.toBuffer(doc).then((buffer) => {
        fs.writeFileSync(filePath, buffer);
    });

    return new Promise((resolve) => {
        resolve(filePath);
    });
}

module.exports = { gerarDOCX };
