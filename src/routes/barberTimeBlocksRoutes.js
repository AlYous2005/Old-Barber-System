const express = require('express');
const router = express.Router();
const barberTimeBlocksController = require('../controllers/barberTimeBlocksController');

router.get('/:barberId', barberTimeBlocksController.getTimeBlocksByBarber);
router.post('/', barberTimeBlocksController.createBlock);
router.patch('/:blockId', barberTimeBlocksController.updateBlock);
router.delete('/:blockId', barberTimeBlocksController.deleteBlock);

module.exports = router;
