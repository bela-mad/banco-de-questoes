const express = require('express');
const router = express.Router();
const questao = require('../controller/questao');

// Só reativar com autenticação e autorização
// router.post('/', questao.create);
router.post('/select-random', questao.selectRandom);
router.post('/contagem', questao.getQuestoesCount);
router.get('/disponibilidade', async (req, res, next) => {
  try {
    res.set('Cache-Control', 'no-store');
    res.json(await require('../services/disponibilidadeLista').carregarDisponibilidade());
  } catch (error) { next(error); }
});
// router.delete('/:id', questao.delete);
// router.put('/:id', questao.update);
router.get('/', questao.getAll);
router.get('/com-respostas', questao.getAllWithAnswers);
router.get('/:id/respostas', questao.getByIdWithAnswers);

module.exports = router;
