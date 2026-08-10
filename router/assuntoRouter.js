const express = require('express');
const router = express.Router();
const assunto = require('../controller/assunto');

// Só reativar com autenticação e autorização
// router.post('/', assunto.create);
// router.delete('/:id', assunto.delete);
// router.put('/:id', assunto.update);
router.get('/:id', assunto.getById);
router.get('/', assunto.getAll);

module.exports = router;
