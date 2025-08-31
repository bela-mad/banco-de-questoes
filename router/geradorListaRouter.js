const express = require('express');
const router = express.Router();
const { gerarListaMultiFormato } = require('../controller/geradorLista');

router.post('/', gerarListaMultiFormato);

module.exports = router;
