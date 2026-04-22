const express = require('express');
const router = express.Router();

const {
  createAppointmentController,
  cancelAppointmentController,
  getAppointmentsByDateController,
  confirmAppointmentController,
  markAppointmentNoShowController,
  markReminderSentController,
  getAppointmentsDetailsByDateController,
  checkInAppointmentController,
  checkNoShowController,
  getOtherAppointments,
} = require('../controllers/appointmentController');

router.get('/', getAppointmentsByDateController);
router.get('/details', getAppointmentsDetailsByDateController);
router.get('/other', getOtherAppointments);

router.post('/', createAppointmentController);
router.patch('/:id/cancel', cancelAppointmentController);
router.patch('/:id/confirm', confirmAppointmentController);
router.patch('/:id/no-show', markAppointmentNoShowController);
router.patch('/:id/reminder-sent', markReminderSentController);
router.patch('/:id/check-in', checkInAppointmentController);
router.patch('/:id/check-no-show', checkNoShowController);

module.exports = router;