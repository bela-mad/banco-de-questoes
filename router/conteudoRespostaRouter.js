const express = require('express');
const router = express.Router();
const conteudoResposta = require('../controller/conteudoResposta');

// Só reativar com autenticação e autorização
// router.post('/', conteudoResposta.create);
// router.delete('/:id', conteudoResposta.delete);
// router.put('/:id', conteudoResposta.update);
router.get('/:id', conteudoResposta.getByRespostaId);

module.exports = router;
