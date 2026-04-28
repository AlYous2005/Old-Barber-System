const supabase = require('../config/supabase');

const getDayOfWeek = (dateString) => {
  const date = new Date(dateString);
  return date.getDay();
};

const timeToMinutes = (timeString) => {
  if (!timeString) return 0;
  const parts = String(timeString).split(':').map(Number);
  const hours = parts[0] || 0;
  const minutes = parts[1] || 0;
  return hours * 60 + minutes;
};

const rangesOverlapMinutes = (aStart, aEnd, bStart, bEnd) =>
  aStart < bEnd && aEnd > bStart;

/**
 * Fetches active time blocks that apply to a calendar date:
 * - recurring_working_days: only when that weekday has active working hours
 * - specific_date: rows matching the date
 */
const fetchActiveTimeBlocksForDate = async (barberId, date) => {
  const dayOfWeek = getDayOfWeek(date);

  const { data: workingHour, error: whError } = await supabase
    .from('working_hours')
    .select('is_active')
    .eq('barber_id', barberId)
    .eq('day_of_week', dayOfWeek)
    .maybeSingle();

  if (whError) {
    throw new Error(whError.message);
  }

  const workingDayActive = Boolean(workingHour?.is_active);

  const [{ data: recurring, error: recErr }, { data: specific, error: specErr }] =
    await Promise.all([
      supabase
        .from('barber_time_blocks')
        .select('*')
        .eq('barber_id', barberId)
        .eq('is_active', true)
        .eq('block_type', 'recurring_working_days'),
      supabase
        .from('barber_time_blocks')
        .select('*')
        .eq('barber_id', barberId)
        .eq('is_active', true)
        .eq('block_type', 'specific_date')
        .eq('specific_date', date),
    ]);

  if (recErr) throw new Error(recErr.message);
  if (specErr) throw new Error(specErr.message);

  const blocks = [...(specific || [])];
  if (workingDayActive) {
    blocks.push(...(recurring || []));
  }

  return blocks;
};

const appointmentOverlapsAnyBlock = (appointmentStartMinutes, appointmentEndMinutes, blocks) => {
  for (const block of blocks) {
    const bStart = timeToMinutes(block.start_time);
    const bEnd = timeToMinutes(block.end_time);
    if (rangesOverlapMinutes(appointmentStartMinutes, appointmentEndMinutes, bStart, bEnd)) {
      return true;
    }
  }
  return false;
};

const slotOverlapsAnyBlock = (slotStart, slotEnd, blocks) => {
  for (const block of blocks) {
    const bStart = timeToMinutes(block.start_time);
    const bEnd = timeToMinutes(block.end_time);
    if (rangesOverlapMinutes(slotStart, slotEnd, bStart, bEnd)) {
      return true;
    }
  }
  return false;
};

module.exports = {
  fetchActiveTimeBlocksForDate,
  appointmentOverlapsAnyBlock,
  slotOverlapsAnyBlock,
  timeToMinutes,
};
