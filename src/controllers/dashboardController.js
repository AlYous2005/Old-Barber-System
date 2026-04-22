const {
  getTodaySummary,
  getAchievementsSummary,
  markDueReminders,
  runNoShowCheck
} = require('../services/dashboardService');

const getTodaySummaryController = async (req, res) => {
  try {
    const { barberId, date } = req.query;

    if (!barberId || !date) {
      return res.status(400).json({
        success: false,
        error: 'barberId and date are required'
      });
    }

    const summary = await getTodaySummary(barberId, date);

    return res.json({
      success: true,
      data: summary
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};
const markDueRemindersController = async (req, res) => {
  try {
    const result = await markDueReminders();

    return res.json({
      success: true,
      data: result
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const runNoShowCheckController = async (req, res) => {
  try {
    const result = await runNoShowCheck();

    return res.json({
      success: true,
      data: result
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const getAchievementsSummaryController = async (req, res) => {
  try {
    const { barberId, range = 'month', status = 'all', date } = req.query;

    if (!barberId) {
      return res.status(400).json({
        success: false,
        error: 'barberId is required'
      });
    }

    const allowedRange = ['week', 'month', 'year', 'day'];
    const rangeKey = allowedRange.includes(range) ? range : 'month';

    if (rangeKey === 'day') {
      const dateStr = date != null ? String(date).trim() : '';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        return res.status(400).json({
          success: false,
          error: 'date query (YYYY-MM-DD) is required when range=day'
        });
      }
    }

    const allowedStatus = ['all', 'done', 'cancelled', 'no_show'];
    const statusKey = allowedStatus.includes(status) ? status : 'all';

    const dayDate =
      rangeKey === 'day' && date != null ? String(date).trim() : null;

    const payload = await getAchievementsSummary(
      barberId,
      rangeKey,
      statusKey,
      dayDate
    );
    const { range: periodRange, ...rest } = payload;

    return res.json({
      success: true,
      data: {
        ...rest,
        period: {
          start: periodRange.start,
          end: periodRange.end,
          rangeKey: periodRange.key,
        },
      },
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

module.exports = {
  getTodaySummaryController,
  getAchievementsSummaryController,
  markDueRemindersController,
  runNoShowCheckController
};