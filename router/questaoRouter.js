const express = require('express');
const router = express.Router();
const questao = require('../controller/questao');

router.post('/', questao.create);
router.delete('/:id', questao.delete);
router.put('/:id', questao.update);
router.get('/com-respostas', questao.getQuestionsWithAnswers);
router.get('/filtrar', questao.searchQuestions);
router.get('/', questao.getAll);

module.exports = router;