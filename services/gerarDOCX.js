const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sizeOf = require('image-size').default || require('image-size');
const { Document, Packer, Paragraph, TextRun, AlignmentType, ImageRun, PageBreak } = require('docx');

const TEMP_DIR = path.join(__dirname, '..', 'temp');
if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

function redimensionarImagemMantendoProporcao(imagePath, maxWidth = 450) {
  try {
    const fileName = path.basename(imagePath);
    const safePath = path.resolve(__dirname, '..', 'uploads', fileName);
    if (!fs.existsSync(safePath)) {
      console.warn("Arquivo não encontrado ou acesso negado:", safePath);
      return null;
    }
    const buffer = fs.readFileSync(safePath);
    const dimensions = sizeOf(buffer);
    const larguraOriginal = dimensions.width;
    const alturaOriginal = dimensions.height;

    const proporcao = alturaOriginal / larguraOriginal;
    // Se a imagem for menor que o maxWidth, mantemos o tamanho original para não perder qualidade.
    // Caso contrário, redimensionamos para o maxWidth.
    const larguraFinal = larguraOriginal > maxWidth ? maxWidth : larguraOriginal;
    const alturaFinal = larguraFinal * proporcao;

    return {
      width: Math.round(larguraFinal),
      height: Math.round(alturaFinal),
      data: buffer
    };
  } catch (e) {
    console.warn("Erro ao obter dimensões da imagem:", imagePath, e.message);
    return null;
  }
}

async function gerarDOCX(questoes, nomeLista, comGabarito) {
  // Substituição de caracteres inválidos
  const safeNomeLista = nomeLista
    .replace(/[$%<>:"/\\|?*]+/g, '_')
    .replace(/\s+/g, '_');
  const sufixo = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}`;
  const fileName = `${safeNomeLista}-${sufixo}.docx`;

  const doc = new Document({
    creator: "SimulaComp - Banco de Questões para Computação",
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
              const imgData = redimensionarImagemMantendoProporcao(imagePath);

              if (imgData) {
                children.push(
                  new Paragraph({
                    children: [
                      new ImageRun({
                        data: imgData.data,
                        transformation: { width: imgData.width, height: imgData.height }
                      })
                    ],
                    alignment: AlignmentType.LEFT,
                  })
                );
              } else {
                children.push(new Paragraph({ children: [new TextRun({ text: `[Imagem não encontrada: ${item.descricao || ''}]`, size: 24 })] }));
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
            const imgData = redimensionarImagemMantendoProporcao(item.caminho);
            if (imgData) {
              children.push(
                new Paragraph({
                  children: [
                    new ImageRun({
                      data: imgData.data,
                      transformation: { width: imgData.width, height: imgData.height }
                    })
                  ],
                  alignment: AlignmentType.LEFT,
                })
              );
            }
            children.push(new Paragraph({ text: "" }));
          }
        });
      }
    } else {
      children.push(new Paragraph({ children: [new TextRun({ text: '[Conteúdo da questão não disponível]', size: 24 })] }));
      children.push(new Paragraph({ text: "" }));
    }
    children.push(new Paragraph({ text: "" }));
  });

  children.push(new Paragraph({ children: [new PageBreak()] }));

  // Gabarito
  if (comGabarito === true || comGabarito === 'true') {
    // Título 
    children.push(
      new Paragraph({ children: [new TextRun("")] }),
      new Paragraph({
        children: [new TextRun({ text: 'Gabarito', bold: true, underline: true, size: 36 })],
        alignment: AlignmentType.CENTER,
      }),
      new Paragraph({ text: "" }),
      new Paragraph({ text: "" })
    );

    // Respostas
    questoes.forEach((questao, index) => {
      children.push(new Paragraph({ children: [new TextRun({ text: `${index + 1}. `, bold: true, size: 24 })] }));
      children.push(new Paragraph({ text: "" }));

      if (Array.isArray(questao.respostas) && questao.respostas.length > 0) {
        questao.respostas.forEach(resposta => {
          if (Array.isArray(resposta.conteudos_respostas) && resposta.conteudos_respostas.length > 0) {
            // Ordena os conteúdos da resposta
            const conteudosOrdenados = [...resposta.conteudos_respostas].sort((a, b) => a.ordem - b.ordem);

            // Pega o primeiro conteúdo para colocar na mesma linha que o número
            const primeiroConteudo = conteudosOrdenados[0];

            if (primeiroConteudo.tipo_conteudo === 'texto' && primeiroConteudo.texto) {
              // Remove os dois últimos parágrafos adicionados (número isolado e a linha em branco)
              // para evitar duplicação como "1." seguido de "1. Alternativa ...".
              if (children.length >= 2) {
                children.pop(); // remove a linha em branco
                children.pop(); // remove o número isolado
              }
              children.push(
                new Paragraph({
                  children: [
                    new TextRun({ text: `${index + 1}. `, bold: true, size: 24 }),
                    new TextRun({ text: primeiroConteudo.texto, size: 24 })
                  ],
                  alignment: AlignmentType.JUSTIFIED
                })
              );

              if (conteudosOrdenados.length > 1) {
                conteudosOrdenados.slice(1).forEach(conteudo => {
                  if (conteudo.tipo_conteudo === 'texto' && conteudo.texto) {
                    children.push(new Paragraph({ children: [new TextRun({ text: conteudo.texto, size: 24 })], alignment: AlignmentType.JUSTIFIED }));
                  } else if (conteudo.tipo_conteudo === 'imagem' && conteudo.caminho) {
                    const imgResData = redimensionarImagemMantendoProporcao(path.join(__dirname, '..', conteudo.caminho), 350);
                    if (imgResData) {
                      children.push(new Paragraph({ children: [new ImageRun({ data: imgResData.data, transformation: { width: imgResData.width, height: imgResData.height } })], alignment: AlignmentType.LEFT }));
                    }
                  }
                });
              }
            } else if (primeiroConteudo.tipo_conteudo === 'imagem' && primeiroConteudo.caminho) {
              conteudosOrdenados.forEach(conteudo => {
                if (conteudo.tipo_conteudo === 'texto') {
                  children.push(new Paragraph({ children: [new TextRun({ text: conteudo.texto, size: 24 })], alignment: AlignmentType.JUSTIFIED }));
                } else if (conteudo.tipo_conteudo === 'imagem' && conteudo.caminho) {
                  const imgResData = redimensionarImagemMantendoProporcao(path.join(__dirname, '..', conteudo.caminho), 350);
                  if (imgResData) {
                    children.push(new Paragraph({ children: [new ImageRun({ data: imgResData.data, transformation: { width: imgResData.width, height: imgResData.height } })], alignment: AlignmentType.LEFT }));
                  }
                }
              });
            }
          }
        });
      }
      children.push(new Paragraph({ text: "" }));
    });
  }

  doc.addSection({ children });

  return Packer.toBuffer(doc).then(buffer => {
    const filePath = path.join(TEMP_DIR, fileName);
    fs.writeFileSync(filePath, buffer);
    return filePath;
  }).catch(err => {
    console.error("Erro ao gerar o DOCX:", err);
    throw err;
  });
}

module.exports = { gerarDOCX };