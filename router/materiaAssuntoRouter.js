const express = require('express');
const router = express.Router();
const materiaAssunto = require('../controller/materiaAssunto');

// Só reativar com autenticação e autorização
// router.post('/:materia_id/assunto/:assunto_id', materiaAssunto.associate);
// router.delete('/:materia_id/assunto/:assunto_id', materiaAssunto.dissociate);
router.get('/:materia_id/assuntos', materiaAssunto.seeAssuntos);
router.get('/', materiaAssunto.listAllAssociations);

module.exports = router;
