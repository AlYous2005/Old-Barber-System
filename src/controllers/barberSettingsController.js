const {
  getBarberSettingsByBarberId,
  updateBarberSettingsByBarberId,
} = require('../services/barberSettingsService');

const getBarberSettings = async (req, res) => {
  try {
    const { barberId } = req.params;

    const data = await getBarberSettingsByBarberId(barberId);

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Get barber settings error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch barber settings',
    });
  }
};

const updateBarberSettings = async (req, res) => {
  try {
    const { barberId } = req.params;
    const { reminder_minutes_before, late_grace_minutes } = req.body;

    if (
      reminder_minutes_before === undefined ||
      late_grace_minutes === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: 'reminder_minutes_before and late_grace_minutes are required',
      });
    }

    const data = await updateBarberSettingsByBarberId(
      barberId,
      reminder_minutes_before,
      late_grace_minutes
    );

    console.log('Updated barber settings data:', data);

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Update barber settings error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Failed to update barber settings',
    });
  }
};

module.exports = {
  getBarberSettings,
  updateBarberSettings,
};