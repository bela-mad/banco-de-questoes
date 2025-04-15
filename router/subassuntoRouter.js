const express = require('express');
const router = express.Router();
const subassunto = require('../controller/subassunto');

router.post('/', subassunto.create);
router.delete('/:id', subassunto.delete);
router.put('/:id', subassunto.update);
router.get('/:id', subassunto.getById);
router.get('/', subassunto.getAll);

module.exports = router;