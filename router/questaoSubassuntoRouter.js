const express = require('express');
const router = express.Router();
const questaoSubassunto = require('../controller/questaoSubassunto');

// Só reativar com autenticação e autorização
// router.post('/:questao_id/subassunto/:subassunto_id', questaoSubassunto.associate);
// router.delete('/:questao_id/subassunto/:subassunto_id', questaoSubassunto.dissociate);
router.get('/:questao_id/subassuntos', questaoSubassunto.seeSubassuntos);
router.get('/', questaoSubassunto.listAllAssociations);

module.exports = router;
