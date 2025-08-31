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
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({ storage: storage });

// Rota para upload
router.post('/upload-imagem', upload.single('imagem'), async (req, res) => {
  try {
    // Use path.relative para garantir um caminho relativo consistente
    const caminhoImagem = path.relative(process.cwd(), req.file.path)
      .replace(/\\/g, '/'); // Converte separadores Windows para Unix

    res.status(200).json({ 
      mensagem: 'Upload feito com sucesso!', 
      caminho: caminhoImagem 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao fazer upload.' });
  }
});

module.exports = router;
