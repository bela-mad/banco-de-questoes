const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const rateLimit = require('express-rate-limit');
const sizeOf = require('image-size').default || require('image-size');
const { UPLOADS_DIR } = require('../services/caminhoImagem');

const router = express.Router();

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { erro: 'Muitos uploads. Tente novamente mais tarde.' },
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1, fields: 5 },
});

function detectarTipoImagem(buffer) {
  if (!Buffer.isBuffer(buffer)) return null;
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { extensao: '.png', mime: 'image/png' };
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { extensao: '.jpg', mime: 'image/jpeg' };
  }
  if (buffer.length >= 6 && ['GIF87a', 'GIF89a'].includes(buffer.subarray(0, 6).toString('ascii'))) {
    return { extensao: '.gif', mime: 'image/gif' };
  }
  if (buffer.length >= 12 && buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP') {
    return { extensao: '.webp', mime: 'image/webp' };
  }
  return null;
}

// Só reativar com autenticação e autorização
/* router.post('/upload-imagem', uploadLimiter, (req, res) => {
  upload.single('imagem')(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ erro: 'Arquivo inválido ou maior que 2 MB.' });
    }
    if (err) return res.status(400).json({ erro: 'Erro ao receber a imagem.' });
    if (!req.file) return res.status(400).json({ erro: 'Nenhuma imagem foi enviada.' });

    const tipo = detectarTipoImagem(req.file.buffer);
    if (!tipo) return res.status(400).json({ erro: 'O arquivo não é uma imagem PNG, JPEG, GIF ou WebP válida.' });

    try {
      const dimensoes = sizeOf(req.file.buffer);
      if (!dimensoes.width || !dimensoes.height || dimensoes.width > 10000 || dimensoes.height > 10000 || dimensoes.width * dimensoes.height > 25_000_000) {
        return res.status(400).json({ erro: 'As dimensões da imagem excedem o limite permitido.' });
      }

      await fs.promises.mkdir(UPLOADS_DIR, { recursive: true });
      const nomeArquivo = `imagem-${crypto.randomUUID()}${tipo.extensao}`;
      const destino = path.join(UPLOADS_DIR, nomeArquivo);
      await fs.promises.writeFile(destino, req.file.buffer, { flag: 'wx' });

      return res.status(201).json({
        mensagem: 'Upload feito com sucesso!',
        caminho: `uploads/${nomeArquivo}`,
        mime: tipo.mime,
      });
    } catch (error) {
      console.error('Erro ao validar ou salvar imagem:', error.message);
      return res.status(400).json({ erro: 'A imagem está corrompida ou não pôde ser processada.' });
    }
  });
}); */

module.exports = router;
module.exports.detectarTipoImagem = detectarTipoImagem;
