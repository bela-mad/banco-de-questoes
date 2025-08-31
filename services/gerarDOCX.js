const fs = require('fs');
const path = require('path');
const sizeOf = require('image-size').default || require('image-size');
const { Document, Packer, Paragraph, TextRun, AlignmentType, ImageRun, PageBreak } = require('docx');

function redimensionarImagemMantendoProporcao(imagePath, maxWidth = 400) {
    try {
        const dimensions = sizeOf(imagePath);
        const scale = maxWidth / dimensions.width;
        const width = Math.round(dimensions.width);
        const height = Math.round(dimensions.height);
        return { width, height };
    } catch (e) {
        console.warn("Erro ao obter dimensões da imagem:", imagePath, e.message);
        return { width: 400, height: 300 };
    }
}

function gerarDOCX(questoes, nomeLista, comGabarito) {
    // Substituição de caracteres inválidos
    const safeNomeLista = nomeLista.replace(/[$%<>:"/\\|?*]+/g, '_');
    const filePath = path.join(__dirname, '..', 'temp', `${safeNomeLista}.docx`);

    const doc = new Document({
        creator: "Banco de Questões para Computação",
        description: "Este documento contém a lista de questões do banco de questões da UESC.",
        title: "Lista de Questões",
        sections: [],
    });

    const children = [];

    // Título da lista
    children.push(
        new Paragraph({
            children: [
                new TextRun({
                    text: `${nomeLista}`,
                    bold: true,
                    underline: {},
                    size: 34,
                }),
            ],
            alignment: AlignmentType.CENTER,
        }),
        new Paragraph({ text: "" })
    );

    // Avisos
    children.push(
        new Paragraph({ text: "" }),
        new Paragraph({
            children: [new TextRun({ text: 'Avisos:', bold: true, size: 24 })],
            alignment: AlignmentType.JUSTIFIED,
        }),
        new Paragraph({ text: "" }),
        new Paragraph({
            children: [new TextRun({ text: '     - A lista foi gerada pelo site Banco de Questões para Computação desenvolvido pela UESC;', size: 24 })],
            alignment: AlignmentType.JUSTIFIED,
        }),
        new Paragraph({ text: "" }),
        new Paragraph({
            children: [new TextRun({ text: '     - Caso tenha solicitado, o gabarito da lista estará na última página;', size: 24 })],
            alignment: AlignmentType.JUSTIFIED,
        }),
        new Paragraph({ text: "" })
    );

    // Questões
    questoes.forEach((questao, index) => {
        // Verifica se há conteúdos para a questão
        if (Array.isArray(questao.conteudos_questoes) && questao.conteudos_questoes.length > 0) {
            // Ordena os conteúdos
            const conteudosOrdenados = [...questao.conteudos_questoes].sort((a, b) => a.ordem - b.ordem);

            const primeiroConteudo = conteudosOrdenados[0];

            if (primeiroConteudo.tipo_conteudo === 'texto' && primeiroConteudo.texto) {
                children.push(
                    new Paragraph({
                        children: [
                            new TextRun({ text: `${index + 1}. `, bold: true, size: 24 }),
                            new TextRun({ text: primeiroConteudo.texto, size: 24 })
                        ],
                        alignment: AlignmentType.JUSTIFIED
                    })
                );
                children.push(new Paragraph({ text: "" })); // Espaço entre conteúdos

                if (conteudosOrdenados.length > 1) {
                    conteudosOrdenados.slice(1).forEach(item => {
                        if (item.tipo_conteudo === 'texto' && item.texto) {
                            children.push(new Paragraph({
                                children: [new TextRun({ text: item.texto, size: 24 })],
                                alignment: AlignmentType.JUSTIFIED
                            }));
                            children.push(new Paragraph({ text: "" })); // Espaço entre conteúdos
                        } else if (item.tipo_conteudo === 'imagem' && item.caminho) {
                            const imagePath = path.join(__dirname, '..', item.caminho);
                            console.log("Tentando carregar imagem:", imagePath);
                            if (fs.existsSync(imagePath)) {
                                const { width, height } = redimensionarImagemMantendoProporcao(imagePath);
                                try {
                                    children.push(
                                        new Paragraph({
                                            children: [
                                                new ImageRun({
                                                    data: fs.readFileSync(imagePath),
                                                    transformation: {
                                                        width,
                                                        height
                                                    }
                                                })
                                            ],
                                            alignment: AlignmentType.LEFT,
                                        })
                                    );
                                } catch (e) {
                                    children.push(
                                        new Paragraph({
                                            children: [new TextRun({ text: `[Erro ao carregar imagem: ${item.descricao}]`, size: 24 })],
                                        })
                                    );
                                }
                            } else {
                                children.push(
                                    new Paragraph({
                                        children: [new TextRun({ text: `[Imagem não encontrada: ${item.descricao}]`, size: 24 })],
                                    })
                                );
                            }
                            children.push(new Paragraph({ text: "" })); // Espaço entre conteúdos
                        }
                    });
                }
            } else if (primeiroConteudo.tipo_conteudo === 'imagem' && primeiroConteudo.caminho) {
                // Se o primeiro conteúdo for uma imagem, mantém o número em uma linha separada
                children.push(
                    new Paragraph({
                        children: [new TextRun({ text: `${index + 1}. `, bold: true, size: 24 })],
                    })
                );
                children.push(new Paragraph({ text: "" })); // Espaço entre conteúdos

                // Processa todos os conteúdos normalmente
                conteudosOrdenados.forEach(item => {
                    if (item.tipo_conteudo === 'texto' && item.texto) {
                        children.push(new Paragraph({
                            children: [new TextRun({ text: item.texto, size: 24 })],
                            alignment: AlignmentType.JUSTIFIED
                        }));
                        children.push(new Paragraph({ text: "" })); // Espaço entre conteúdos
                    } else if (item.tipo_conteudo === 'imagem' && item.caminho) {
                        const imagePath = path.join(__dirname, '..', item.caminho);
                        console.log("Tentando carregar imagem:", imagePath);
                        if (fs.existsSync(imagePath)) {
                            const { width, height } = redimensionarImagemMantendoProporcao(imagePath);
                            try {
                                children.push(
                                    new Paragraph({
                                        children: [
                                            new ImageRun({
                                                data: fs.readFileSync(imagePath),
                                                transformation: {
                                                    width,
                                                    height
                                                }
                                            })
                                        ],
                                        alignment: AlignmentType.LEFT,
                                    })
                                );
                            } catch (e) {
                                children.push(
                                    new Paragraph({
                                        children: [new TextRun({ text: `[Erro ao carregar imagem: ${item.descricao}]`, size: 24 })],
                                    })
                                );
                            }
                        } else {
                            children.push(
                                new Paragraph({
                                    children: [new TextRun({ text: `[Imagem não encontrada: ${item.descricao}]`, size: 24 })],
                                })
                            );
                        }
                        children.push(new Paragraph({ text: "" })); // Espaço entre conteúdos
                    }
                });
            }
        } else {
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: '[Conteúdo da questão não disponível]', size: 24 })],
                })
            );
            children.push(new Paragraph({ text: "" })); // Espaço entre conteúdos
        }

        children.push(new Paragraph({ text: "" })); // Espaço entre questões
    });

    // Quebra de página
    children.push(new Paragraph({
        children: [new PageBreak()]
    }));

    // Gabarito
    if (comGabarito === true || comGabarito === 'true') {
        // Título 
        children.push(
            new Paragraph({ children: [new TextRun("")] }),
            new Paragraph({
                children: [
                    new TextRun({ text: 'Gabarito', bold: true, underline: true, size: 36 }),
                ],
                alignment: AlignmentType.CENTER,
            }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "" })
        );

        // Respostas
        questoes.forEach((questao, index) => {
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: `${index + 1}. `, bold: true, size: 24 })],
                })
            );
            children.push(new Paragraph({ text: "" })); // Espaço entre conteúdos

            if (Array.isArray(questao.respostas) && questao.respostas.length > 0) {
                questao.respostas.forEach(resposta => {
                    if (Array.isArray(resposta.conteudos_respostas) && resposta.conteudos_respostas.length > 0) {
                        // Ordena os conteúdos da resposta
                        const conteudosOrdenados = [...resposta.conteudos_respostas].sort((a, b) => a.ordem - b.ordem);

                        // Pega o primeiro conteúdo para colocar na mesma linha que o número
                        const primeiroConteudo = conteudosOrdenados[0];

                        if (primeiroConteudo.tipo_conteudo === 'texto' && primeiroConteudo.texto) {
                            // Substitui o parágrafo do número com um que inclui o primeiro texto
                            children.pop(); // Remove o parágrafo do número

                            children.push(
                                new Paragraph({
                                    children: [
                                        new TextRun({ text: `${index + 1}. `, bold: true, size: 24 }),
                                        new TextRun({ text: primeiroConteudo.texto, size: 24 })
                                    ],
                                    alignment: AlignmentType.JUSTIFIED
                                })
                            );

                            // Adiciona os conteúdos restantes 
                            if (conteudosOrdenados.length > 1) {
                                conteudosOrdenados.slice(1).forEach(conteudo => {
                                    if (conteudo.tipo_conteudo === 'texto' && conteudo.texto) {
                                        children.push(new Paragraph({
                                            children: [new TextRun({ text: conteudo.texto, size: 24 })],
                                            alignment: AlignmentType.JUSTIFIED
                                        }));
                                    } else if (conteudo.tipo_conteudo === 'imagem' && conteudo.caminho) {
                                        try {
                                            const imagePath = path.join('..', conteudo.caminho);
                                            const absolutePath = path.resolve(__dirname, imagePath);

                                            if (fs.existsSync(absolutePath)) {
                                                const { width, height } = redimensionarImagemMantendoProporcao(imagePath);

                                                children.push(
                                                    new Paragraph({
                                                        children: [
                                                            new ImageRun({
                                                                data: fs.readFileSync(imagePath),
                                                                transformation: {
                                                                    width,
                                                                    height
                                                                }
                                                            })
                                                        ],
                                                        alignment: AlignmentType.LEFT,
                                                    })
                                                );
                                            } else {
                                                children.push(
                                                    new Paragraph({
                                                        children: [new TextRun({
                                                            text: `[Imagem não encontrada: ${conteudo.descricao || 'sem descrição'}]`,
                                                            size: 24
                                                        })],
                                                    })
                                                );
                                            }
                                        } catch (e) {
                                            children.push(
                                                new Paragraph({
                                                    children: [new TextRun({
                                                        text: `[Erro ao carregar imagem: ${e.message}]`,
                                                        size: 24
                                                    })],
                                                })
                                            );
                                        }
                                    }
                                });
                            }
                        } else if (primeiroConteudo.tipo_conteudo === 'imagem' && primeiroConteudo.caminho) {
                            conteudosOrdenados.forEach(conteudo => {
                                if (conteudo.tipo_conteudo === 'texto' && conteudo.texto) {
                                    children.push(new Paragraph({
                                        children: [new TextRun({ text: conteudo.texto, size: 24 })],
                                        alignment: AlignmentType.JUSTIFIED
                                    }));
                                } else if (conteudo.tipo_conteudo === 'imagem' && conteudo.caminho) {
                                    try {
                                        const imagePath = path.join('..', conteudo.caminho);
                                        const absolutePath = path.resolve(__dirname, imagePath);

                                        if (fs.existsSync(absolutePath)) {
                                            const { width, height } = redimensionarImagemMantendoProporcao(imagePath);

                                            children.push(
                                                new Paragraph({
                                                    children: [
                                                        new ImageRun({
                                                            data: fs.readFileSync(imagePath),
                                                            transformation: {
                                                                width,
                                                                height
                                                            }
                                                        })
                                                    ],
                                                    alignment: AlignmentType.LEFT,
                                                })
                                            );
                                        } else {
                                            children.push(
                                                new Paragraph({
                                                    children: [new TextRun({
                                                        text: `[Imagem não encontrada: ${conteudo.descricao || 'sem descrição'}]`,
                                                        size: 24
                                                    })],
                                                })
                                            );
                                        }
                                    } catch (e) {
                                        children.push(
                                            new Paragraph({
                                                children: [new TextRun({
                                                    text: `[Erro ao carregar imagem: ${e.message}]`,
                                                    size: 24
                                                })],
                                            })
                                        );
                                    }
                                }
                            });
                        }
                    } else {
                        children.push(
                            new Paragraph({
                                children: [new TextRun({ text: '[Conteúdo da resposta não disponível]', size: 24 })],
                            })
                        );
                        children.push(new Paragraph({ text: "" })); // Espaço entre conteúdos
                    }
                });
            } else {
                children.push(
                    new Paragraph({
                        children: [new TextRun({ text: '[Conteúdo da resposta não disponível]', size: 24 })],
                    })
                );
                children.push(new Paragraph({ text: "" })); // Espaço entre conteúdos
            }

            children.push(new Paragraph({ text: "" })); // Espaço entre questões
        });
    }

    doc.addSection({ children });

    return Packer.toBuffer(doc).then(buffer => {
        fs.writeFileSync(filePath, buffer);
        return filePath;
    }).catch(err => {
        console.error("Erro ao gerar o DOCX:", err);
        throw err;
    });
}

module.exports = { gerarDOCX };