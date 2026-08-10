const express = require('express');
const router = express.Router();
const materia = require('../controller/materia');

// Só reativar com autenticação e autorização
// router.post('/', materia.create);
// router.delete('/:id', materia.delete);
// router.put('/:id', materia.update);
router.get('/:id', materia.getById);
router.get('/', materia.getAll);

module.exports = router;
