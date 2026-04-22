const express = require('express');
const router = express.Router();

const {
  getWorkingHoursByBarber,
  updateWorkingHoursByBarberAndDay,
} = require('../controllers/workingHoursController');

router.get('/:barberId', getWorkingHoursByBarber);
router.patch(
  '/:barberId/:dayOfWeek',
  updateWorkingHoursByBarberAndDay
);

module.exports = router;