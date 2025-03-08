const express = require('express');
const router = express.Router();
const materiaAssunto = require('../controller/materiaAssunto');

router.post('/:materia_id/assunto/:assunto_id', materiaAssunto.associate);
router.delete('/:materia_id/assunto/:assunto_id', materiaAssunto.desassociate);
router.get('/:materia_id/assuntos', materiaAssunto.seeAssuntos);
router.get('/assunto/:assunto_id/materias', materiaAssunto.seeMaterias);

module.exports = router;