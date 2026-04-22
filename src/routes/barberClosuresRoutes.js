const express = require('express');
const router = express.Router();
const closuresController = require('../controllers/barberClosuresController');

router.get('/:barberId', closuresController.getClosuresByBarber);
router.post('/', closuresController.createClosure);
router.patch('/:closureId', closuresController.updateClosure);
router.delete('/:closureId', closuresController.deleteClosure);

module.exports = router;