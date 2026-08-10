const express = require('express');
const router = express.Router();
const assuntoSubassunto = require('../controller/assuntoSubassunto');

// Só reativar com autenticação e autorização
// router.post('/:assunto_id/subassunto/:subassunto_id', assuntoSubassunto.associate);
// router.delete('/:assunto_id/subassunto/:subassunto_id', assuntoSubassunto.dissociate);
router.get('/:assunto_id/subassuntos', assuntoSubassunto.seeSubassuntos);
router.get('/', assuntoSubassunto.listAllAssociations);

module.exports = router;
