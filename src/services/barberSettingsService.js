const supabase = require('../config/supabase');

const getBarberSettingsByBarberId = async (barberId) => {
  const { data, error } = await supabase
    .from('barber_settings')
    .select('barber_id, reminder_minutes_before, late_grace_minutes')
    .eq('barber_id', barberId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const updateBarberSettingsByBarberId = async (
  barberId,
  reminderMinutesBefore,
  lateGraceMinutes
) => {
  const { data, error } = await supabase
    .from('barber_settings')
    .update({
      reminder_minutes_before: reminderMinutesBefore,
      late_grace_minutes: lateGraceMinutes,
    })
    .eq('barber_id', barberId)
    .select('barber_id, reminder_minutes_before, late_grace_minutes');

  if (error) {
    throw new Error(error.message);
  }

  return data?.[0] || null;
};

module.exports = {
  getBarberSettingsByBarberId,
  updateBarberSettingsByBarberId
};