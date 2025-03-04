const express = require('express');
const router = express.Router();
const questao = require('../controller/questao');

// Arquivo

// Assunto

// Materia

// Questao
// router.post('/criar/questao', questao.create);
// router.get('listar/questao/:page', questao.findAll);
// router.put('/atualizar/questao/:id', questao.update);

router.post('/questoes', questao.criarQuestao); // Criar questão
router.delete('/questoes/:id', questao.deletarQuestao); // Deletar questão
router.get('/questoes', questao.verTodasQuestoes); // Ver todas as questões
router.get('/questoes/filtrar', questao.filtrarQuestoes); // Filtrar questões
router.get('/questoes/aleatorias', questao.verQuestoesAleatorias); // Buscar questões aleatórias
router.put('/questoes/:id', questao.atualizarQuestao); // Atualizar questão

// QuestaoArquivo

// QuestaoResposta

// Resposta

// Subassunto