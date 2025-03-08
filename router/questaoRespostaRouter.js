const express = require('express');
const router = express.Router();
const questaoResposta = require('../controller/questaoResposta');

router.post('/:questao_id/resposta/:resposta_id', questaoResposta.associate);
router.delete('/:questao_id/resposta/:resposta_id', questaoResposta.desassociate);
router.get('/:questao_id/respostas', questaoResposta.seeRespostas);
router.get('/resposta/:resposta_id/questoes', questaoResposta.seeQuestoes);

module.exports = router;