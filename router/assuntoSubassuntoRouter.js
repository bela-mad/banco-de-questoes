const express = require('express');
const router = express.Router();
const assuntoSubassunto = require('../controller/assuntoSubassunto');

router.post('/:assunto_id/subassunto/:subassunto_id', assuntoSubassunto.associate);
router.delete('/:assunto_id/subassunto/:subassunto_id', assuntoSubassunto.desassociate);
router.get('/:assunto_id/subassuntos', assuntoSubassunto.seeSubassuntos);
router.get('/subassunto/:subassunto_id/assuntos', assuntoSubassunto.seeAssuntos);

module.exports = router;
