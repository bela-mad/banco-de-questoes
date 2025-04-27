const express = require('express');
const router = express.Router();
const conteudoResposta = require('../controller/conteudoResposta');

router.post('/', conteudoResposta.create);
router.delete('/:id', conteudoResposta.delete);
router.put('/:id', conteudoResposta.update);
router.get('/:id', conteudoResposta.getByRespostaId);

module.exports = router;