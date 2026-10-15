const express = require('express');
const multer = require('multer');
const { criarLimite } = require('../services/limitesSubmissao');
const submissao = require('../controller/submissao');
const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 0, parts: 1 } });
const limiteEnvio = criarLimite(30, 'enviar questões');
const limiteUpload = criarLimite(60, 'enviar imagens');
const limiteCorrecao = criarLimite(30, 'enviar correções');
const limiteConsulta = criarLimite(60, 'consultar correções');

router.get('/correcao', limiteConsulta, require('../controller/correcaoSubmissao').obter);
router.put('/correcao', limiteCorrecao, require('../controller/correcaoSubmissao').corrigir);
router.get('/catalogo', submissao.catalogo);
router.post('/imagens', limiteUpload, upload.single('imagem'), submissao.imagem);
router.post('/', limiteEnvio, submissao.create);
router.use(require('../middleware/erroAdmin'));

module.exports = router;
