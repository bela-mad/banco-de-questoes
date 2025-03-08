const express = require('express');
const router = express.Router();
const questaoAssunto = require('../controller/questaoAssunto');

router.post('/:questao_id/assunto/:assunto_id', questaoAssunto.associate);
router.delete('/:questao_id/assunto/:assunto_id', questaoAssunto.desassociate);
router.get('/:questao_id/assuntos', questaoAssunto.seeAssuntos);
router.get('/assunto/:assunto_id/questoes', questaoAssunto.seeQuestoes);

module.exports = router;