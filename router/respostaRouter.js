const express = require('express');
const router = express.Router();
const resposta = require('../controller/resposta');

// Só reativar com autenticação e autorização
// router.post('/', resposta.create);
// router.delete('/:id', resposta.delete);
// router.put('/:id', resposta.update);
router.get('/:id', resposta.getById);
router.get('/', resposta.getAll);

module.exports = router;
