const cron = require('node-cron');
const {
  markDueReminders,
  runNoShowCheck,
  runAutoCompleteAfterAppointmentEnd,
} = require('../services/dashboardService');

const startScheduler = () => {
  cron.schedule('* * * * *', async () => {
    try {
      console.log('Running reminder job...');
      const reminderResult = await markDueReminders();
      console.log('Reminder job result:', reminderResult);
    } catch (error) {
      console.error('Reminder job error:', error.message);
    }

    try {
      console.log('Running no-show job...');
      const noShowResult = await runNoShowCheck();
      console.log('No-show job result:', noShowResult);
    } catch (error) {
      console.error('No-show job error:', error.message);
    }
        try {
      console.log('Running auto-complete job...');
      const autoCompleteResult = await runAutoCompleteAfterAppointmentEnd();
      console.log('Auto-complete job result:', autoCompleteResult);
    } catch (error) {
      console.error('Auto-complete job error:', error.message);
    }
  });
};

module.exports = {
  startScheduler
};