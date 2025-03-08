const express = require('express');
const router = express.Router();
const questaoSubassunto = require('../controller/questaoSubassunto');

router.post('/:questao_id/subassunto/:subassunto_id', questaoSubassunto.associate);
router.delete('/:questao_id/subassunto/:subassunto_id', questaoSubassunto.desassociate);
router.get('/:questao_id/subassuntos', questaoSubassunto.seeSubassuntos);
router.get('/subassunto/:subassunto_id/questoes', questaoSubassunto.seeQuestoes);

module.exports = router;