const express = require('express');
const router = express.Router();

const { getAvailableSlotsController } = require('../controllers/availableSlotsController');

router.get('/', getAvailableSlotsController);

module.exports = router;