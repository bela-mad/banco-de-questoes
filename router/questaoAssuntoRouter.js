const express = require('express');
const router = express.Router();
const questaoAssunto = require('../controller/questaoAssunto');

// Só reativar com autenticação e autorização
// router.post('/:questao_id/assunto/:assunto_id', questaoAssunto.associate);
// router.delete('/:questao_id/assunto/:assunto_id', questaoAssunto.dissociate);
router.get('/:questao_id/assuntos', questaoAssunto.seeAssuntos);
router.get('/', questaoAssunto.listAllAssociations);

module.exports = router;
