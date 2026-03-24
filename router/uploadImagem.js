const express = require('express');
const multer = require('multer');
const path = require('path');

const router = express.Router();

// Pasta onde as imagens serão salvas localmente
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // crie essa pasta na raiz do projeto
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

// Filtro para aceitar apenas imagens
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mime = allowedTypes.test(file.mimetype);

  if (ext && mime) {
    return cb(null, true);
  }
  cb(new Error('Apenas imagens são permitidas (ex.: jpeg, jpg, png, gif, webp).'));
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 } // limite de 2MB por imagem
});

// Rota para upload
router.post('/upload-imagem', (req, res) => {
  upload.single('imagem')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      // Erros do próprio Multer (ex: arquivo muito grande)
      return res.status(400).json({ erro: `Erro no upload: ${err.message}` });
    } else if (err) {
      // Erro do nosso fileFilter ou outros
      return res.status(400).json({ erro: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ erro: 'Nenhuma imagem foi enviada.' });
    }

    try {
      // Caminho relativo limpo para salvar no banco
      const caminhoImagem = path.relative(process.cwd(), req.file.path)
        .replace(/\\/g, '/');

      res.status(200).json({
        mensagem: 'Upload feito com sucesso!',
        caminho: caminhoImagem
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: 'Erro interno ao processar o caminho da imagem.' });
    }
  });
});

module.exports = router;
