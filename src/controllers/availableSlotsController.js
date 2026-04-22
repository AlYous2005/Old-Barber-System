const { getAvailableSlots } = require('../services/availableSlotsService');

const getAvailableSlotsController = async (req, res) => {
  try {
    const { barberId, serviceId, date } = req.query;

    if (!barberId || !serviceId || !date) {
      return res.status(400).json({
        success: false,
        error: 'barberId, serviceId, and date are required'
      });
    }

    const slots = await getAvailableSlots(barberId, serviceId, date);

    return res.json({
      success: true,
      data: slots
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

module.exports = {
  getAvailableSlotsController
};