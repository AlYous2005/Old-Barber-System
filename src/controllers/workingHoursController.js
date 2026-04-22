const supabase = require('../config/supabase');

const getWorkingHoursByBarber = async (req, res) => {
  try {
    const { barberId } = req.params;

    const { data, error } = await supabase
      .from('working_hours')
      .select('*')
      .eq('barber_id', barberId)
      .order('day_of_week', { ascending: true });

    if (error) {
      return res.status(500).json({
        success: false,
        error: error.message
      });
    }

    return res.json({
      success: true,
      data
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const updateWorkingHoursByBarberAndDay = async (req, res) => {
  try {
    const { barberId, dayOfWeek } = req.params;
    const { start_time, end_time, is_active } = req.body || {};

    if (
      start_time === undefined &&
      end_time === undefined &&
      is_active === undefined
    ) {
      return res.status(400).json({
        success: false,
        error: 'start_time, end_time, or is_active are required',
      });
    }

    const updates = {};
    if (start_time !== undefined) updates.start_time = start_time;
    if (end_time !== undefined) updates.end_time = end_time;
    if (is_active !== undefined) updates.is_active = is_active;

    const { data, error } = await supabase
      .from('working_hours')
      .update(updates)
      .eq('barber_id', barberId)
      .eq('day_of_week', dayOfWeek)
      .select('*')
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        success: false,
        error: error.message,
      });
    }

    if (!data) {
      return res.status(404).json({
        success: false,
        error: 'Working hours not found for this day',
      });
    }

    return res.json({
      success: true,
      data,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

module.exports = {
  getWorkingHoursByBarber,
  updateWorkingHoursByBarberAndDay,
};