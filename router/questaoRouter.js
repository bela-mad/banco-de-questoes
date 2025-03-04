const express = require('express');
const router = express.Router();
const questao = require('../controller/questao');

// router.post('/criar/questao', questao.create);
// router.get('listar/questao/:page', questao.findAll);
// router.put('/atualizar/questao/:id', questao.update);

// router.post('/', questao.criarQuestao); // Criar questão
// router.delete('/:id', questao.deletarQuestao); // Deletar questão
router.get('/', questao.verTodasQuestoes); // Ver todas as questões
// router.get('/filtrar', questao.filtrarQuestoes); // Filtrar questões
// router.get('/aleatorias', questao.verQuestoesAleatorias); // Buscar questões aleatórias
// router.put('/:id', questao.atualizarQuestao); // Atualizar questão


module.exports = router;