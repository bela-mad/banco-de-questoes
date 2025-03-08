const express = require('express');
const router = express.Router();
const resposta = require('../controller/resposta');

router.post('/', resposta.criar);
router.delete('/:id', resposta.deletar);
router.put('/:id', resposta.atualizar);
router.get('/:id', resposta.getById);
router.get('/', resposta.getAll);

module.exports = router;