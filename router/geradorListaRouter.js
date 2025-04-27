const express = require('express');
const router = express.Router();
const { gerarPDFLista, gerarDOCXLista } = require('../controller/geradorLista');

router.post('/gerar-pdf', gerarPDFLista);
router.post('/gerar-docx', gerarDOCXLista);

module.exports = router;
