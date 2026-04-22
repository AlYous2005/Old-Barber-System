const express = require('express');
const router = express.Router();
const barberSettingsController = require('../controllers/barberSettingsController');

router.get('/:barberId', barberSettingsController.getBarberSettings);
router.patch('/:barberId', barberSettingsController.updateBarberSettings);

module.exports = router;