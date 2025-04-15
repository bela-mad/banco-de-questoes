const express = require('express');
const router = express.Router();
const questaoArquivo = require('../controller/questaoArquivo');

router.post('/:questao_id/arquivo/:arquivo_id', questaoArquivo.associate);
router.delete('/:questao_id/arquivo/:arquivo_id', questaoArquivo.dissociate);
router.get('/:questao_id/arquivos', questaoArquivo.seeArquivos);
router.get('/', questaoArquivo.listAllAssociations);

module.exports = router;