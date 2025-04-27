// const fs = require('fs');
// const path = require('path');
// const { Document, Packer, Paragraph, Media } = require('docx');

// // Cria o documento
// const doc = new Document();

// // Caminho da imagem
// const logoPath = path.join(__dirname, '..', 'public', 'imagens', 'logo.png');

// // Adiciona a imagem
// const image = Media.addImage(doc, fs.readFileSync(logoPath), 80, 80);

// // Adiciona a imagem no parágrafo
// doc.addSection({
//   children: [
//     new Paragraph(image)
//   ]
// });

// // Exportar o DOCX
// Packer.toBuffer(doc).then((buffer) => {
//   fs.writeFileSync('lista.docx', buffer);
// });
