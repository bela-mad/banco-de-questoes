const express = require('express');
const router = express.Router();
const resposta = require('../controller/resposta');

router.post('/', resposta.create);
router.delete('/:id', resposta.delete);
router.put('/:id', resposta.update);
router.get('/:id', resposta.getById);
router.get('/', resposta.getAll);

module.exports = router;