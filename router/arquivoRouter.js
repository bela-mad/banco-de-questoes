const express = require('express');
const router = express.Router();
const arquivo = require('../controller/arquivo');

router.post('/', arquivo.create);
router.delete('/:id', arquivo.delete);
router.put('/:id', arquivo.update);
router.get('/:id', arquivo.getById);
router.get('/', arquivo.getAll);

module.exports = router;