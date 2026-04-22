const express = require('express');
const router = express.Router();

const {
  getTodaySummaryController,
  getAchievementsSummaryController,
  markDueRemindersController,
  runNoShowCheckController
} = require('../controllers/dashboardController');

router.get('/today-summary', getTodaySummaryController);
router.get('/achievements-summary', getAchievementsSummaryController);
router.patch('/run-reminders', markDueRemindersController);
router.patch('/run-no-show-check', runNoShowCheckController);

module.exports = router;