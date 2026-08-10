const express = require('express');
const router = express.Router();
const conteudoQuestao = require('../controller/conteudoQuestao');

// Só reativar com autenticação e autorização
// router.post('/', conteudoQuestao.create);
// router.delete('/:id', conteudoQuestao.delete);
// router.put('/:id', conteudoQuestao.update);
router.get('/:id', conteudoQuestao.getByQuestaoId);

module.exports = router;
