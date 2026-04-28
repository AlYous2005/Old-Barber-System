const supabase = require('../config/supabase');
const {
  fetchActiveTimeBlocksForDate,
  slotOverlapsAnyBlock,
} = require('./barberTimeBlocksAvailability');

const getDayOfWeek = (dateString) => {
  const date = new Date(dateString);
  return date.getDay();
};

const timeToMinutes = (timeString) => {
  const [hours, minutes] = timeString.split(':').map(Number);
  return (hours * 60) + minutes;
};

const minutesToTime = (totalMinutes) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const paddedHours = String(hours).padStart(2, '0');
  const paddedMinutes = String(minutes).padStart(2, '0');

  return `${paddedHours}:${paddedMinutes}`;
};

const getAvailableSlots = async (barberId, serviceId, date) => {
  const { data: service, error: serviceError } = await supabase
    .from('services')
    .select('*')
    .eq('id', serviceId)
    .eq('barber_id', barberId)
    .single();

  if (serviceError || !service) {
    throw new Error('Service not found');
  }

  const dayOfWeek = getDayOfWeek(date);

  const { data: workingHour, error: workingHourError } = await supabase
    .from('working_hours')
    .select('*')
    .eq('barber_id', barberId)
    .eq('day_of_week', dayOfWeek)
    .single();

  if (workingHourError || !workingHour) {
    return [];
  }

  if (!workingHour.is_active) {
    return [];
  }

  const { data: closure } = await supabase
    .from('barber_closures')
    .select('*')
    .eq('barber_id', barberId)
    .eq('closure_date', date)
    .maybeSingle();

  if (closure) {
    return [];
  }

  const timeBlocks = await fetchActiveTimeBlocksForDate(barberId, date);

  const { data: appointments, error: appointmentsError } = await supabase
    .from('appointments')
    .select('*')
    .eq('barber_id', barberId)
    .eq('appointment_date', date)
    // إبقاء المواعيد المكتملة مبكراً ضمن التضارب الزمني حتى appointment_end.
    .in('status', ['booked', 'confirmed', 'done']);

  if (appointmentsError) {
    throw new Error(appointmentsError.message);
  }

  const serviceDuration = service.duration_minutes;
  const workStart = timeToMinutes(workingHour.start_time);
  const workEnd = timeToMinutes(workingHour.end_time);

  const availableSlots = [];

  for (let slotStart = workStart; slotStart < workEnd; slotStart += 15) {
    const slotEnd = slotStart + serviceDuration;

    if (slotEnd > workEnd) {
      continue;
    }

    let hasConflict = false;

    for (const appointment of appointments) {
      const appointmentStart = timeToMinutes(appointment.appointment_start);
      const appointmentEnd = timeToMinutes(appointment.appointment_end);

      const isConflict =
        slotStart < appointmentEnd &&
        slotEnd > appointmentStart;

      if (isConflict) {
        hasConflict = true;
        break;
      }
    }

    if (!hasConflict && slotOverlapsAnyBlock(slotStart, slotEnd, timeBlocks)) {
      hasConflict = true;
    }

    if (!hasConflict) {
      availableSlots.push(minutesToTime(slotStart));
    }
  }

  return availableSlots;
};

module.exports = {
  getAvailableSlots
};