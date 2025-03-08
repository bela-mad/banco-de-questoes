const express = require('express');
const router = express.Router();
const subassunto = require('../controller/subassunto');

router.post('/subassuntos', subassunto.criar);
router.delete('/subassuntos/:id', subassunto.deletar);
router.put('/subassuntos/:id', subassunto.atualizar);
router.get('/subassuntos/:id', subassunto.getById);
router.get('/subassuntos', subassunto.getAll);

module.exports = router;