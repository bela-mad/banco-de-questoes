const express = require('express');
const router = express.Router();
const questaoResposta = require('../controller/questaoResposta');

// Só reativar com autenticação e autorização
// router.post('/:questao_id/resposta/:resposta_id', questaoResposta.associate);
// router.delete('/:questao_id/resposta/:resposta_id', questaoResposta.dissociate);
router.get('/:questao_id/respostas', questaoResposta.seeRespostas);
router.get('/', questaoResposta.listAllAssociations);

module.exports = router;
