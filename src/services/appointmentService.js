const supabase = require('../config/supabase');
const {
  fetchActiveTimeBlocksForDate,
  appointmentOverlapsAnyBlock,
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

const createAppointment = async (appointmentData) => {
  const {
    barber_id,
    customer_id,
    service_id,
    appointment_date,
    appointment_start,
    status,
    no_show_marked,
    reminder_sent
  } = appointmentData;

  const { data: service, error: serviceError } = await supabase
  .from('services')
  .select('*')
  .eq('id', service_id)
  .eq('barber_id', barber_id)
  .eq('is_active', true)
  .single();

  if (serviceError || !service) {
    throw new Error('Service not found for this barber');
  }

  const dayOfWeek = getDayOfWeek(appointment_date);

  const { data: workingHour, error: workingHourError } = await supabase
    .from('working_hours')
    .select('*')
    .eq('barber_id', barber_id)
    .eq('day_of_week', dayOfWeek)
    .single();

  if (workingHourError || !workingHour) {
    throw new Error('Working hours not found for this day');
  }

  if (!workingHour.is_active) {
    throw new Error('This day is not available for booking');
  }

  const { data: closure } = await supabase
    .from('barber_closures')
    .select('*')
    .eq('barber_id', barber_id)
    .eq('closure_date', appointment_date)
    .maybeSingle();

  if (closure) {
    throw new Error('This date is closed');
  }

  const appointmentStartMinutes = timeToMinutes(appointment_start);
  const appointmentEndMinutes = appointmentStartMinutes + service.duration_minutes;

  const workStartMinutes = timeToMinutes(workingHour.start_time);
  const workEndMinutes = timeToMinutes(workingHour.end_time);

  if (appointmentStartMinutes < workStartMinutes || appointmentEndMinutes > workEndMinutes) {
    throw new Error('Appointment is outside working hours');
  }

  const timeBlocks = await fetchActiveTimeBlocksForDate(barber_id, appointment_date);
  if (appointmentOverlapsAnyBlock(appointmentStartMinutes, appointmentEndMinutes, timeBlocks)) {
    throw new Error('Selected time overlaps unavailable hours');
  }

  const appointment_end = minutesToTime(appointmentEndMinutes);

  const { data: existingAppointments, error: existingAppointmentsError } = await supabase
    .from('appointments')
    .select('*')
    .eq('barber_id', barber_id)
    .eq('appointment_date', appointment_date)
    // الموعد الذي تم تسجيل حضوره مبكراً (status=done) يجب أن يبقى حاجزاً للوقت حتى نهايته الأصلية.
    .in('status', ['booked', 'confirmed', 'done']);

  if (existingAppointmentsError) {
    throw new Error(existingAppointmentsError.message);
  }

  for (const appointment of existingAppointments) {
    const existingStart = timeToMinutes(appointment.appointment_start);
    const existingEnd = timeToMinutes(appointment.appointment_end);

    const isConflict =
      appointmentStartMinutes < existingEnd &&
      appointmentEndMinutes > existingStart;

    if (isConflict) {
      throw new Error('This time slot is already booked');
    }
  }

  const { data, error } = await supabase
    .from('appointments')
    .insert([
      {
        barber_id,
        customer_id,
        service_id,
        appointment_date,
        appointment_start,
        appointment_end,
        status,
        no_show_marked,
        reminder_sent
      }
    ])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};
const cancelAppointment = async (appointmentId) => {
  const { data: existingAppointment, error: existingAppointmentError } = await supabase
    .from('appointments')
    .select('*')
    .eq('id', appointmentId)
    .single();

  if (existingAppointmentError || !existingAppointment) {
    throw new Error('Appointment not found');
  }

  const { data, error } = await supabase
    .from('appointments')
    .update({
      status: 'cancelled'
    })
    .eq('id', appointmentId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};
const getAppointmentsByDate = async (barberId, date) => {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .eq('barber_id', barberId)
    .eq('appointment_date', date)
    .order('appointment_start', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const confirmAppointment = async (appointmentId) => {
  const { data: existingAppointment, error: existingAppointmentError } = await supabase
    .from('appointments')
    .select('*')
    .eq('id', appointmentId)
    .single();

  if (existingAppointmentError || !existingAppointment) {
    throw new Error('Appointment not found');
  }

  const { data, error } = await supabase
    .from('appointments')
    .update({
      status: 'confirmed'
    })
    .eq('id', appointmentId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const markAppointmentNoShow = async (appointmentId) => {
  const { data: existingAppointment, error: existingAppointmentError } = await supabase
    .from('appointments')
    .select('*')
    .eq('id', appointmentId)
    .single();

  if (existingAppointmentError || !existingAppointment) {
    throw new Error('Appointment not found');
  }

  const { data, error } = await supabase
    .from('appointments')
    .update({
      status: 'no_show',
      no_show_marked: true
    })
    .eq('id', appointmentId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const markReminderSent = async (appointmentId) => {
  const { data: existingAppointment, error: existingAppointmentError } = await supabase
    .from('appointments')
    .select('*')
    .eq('id', appointmentId)
    .single();

  if (existingAppointmentError || !existingAppointment) {
    throw new Error('Appointment not found');
  }

  const { data, error } = await supabase
    .from('appointments')
    .update({
      reminder_sent: true
    })
    .eq('id', appointmentId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const getAppointmentsDetailsByDate = async (barberId, date) => {
  const { data, error } = await supabase
    .from('appointments')
    .select(`
      id,
      barber_id,
      customer_id,
      service_id,
      appointment_date,
      appointment_start,
      appointment_end,
      status,
      reminder_sent,
      no_show_marked,
      created_at,
      customers (
        cus_id,
        cus_name,
        phone,
        platform,
        platform_user_id
      ),
      services (
        id,
        service_name,
        duration_minutes
      )
    `)
    .eq('barber_id', barberId)
    .eq('appointment_date', date)
    .order('appointment_start', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const checkInAppointment = async (appointmentId) => {
  const { data: existingAppointment, error: existingAppointmentError } = await supabase
    .from('appointments')
    .select('*')
    .eq('id', appointmentId)
    .single();

  if (existingAppointmentError || !existingAppointment) {
    throw new Error('Appointment not found');
  }

  const { data, error } = await supabase
    .from('appointments')
    .update({
     checked_in: true,
     status: 'done'
     })
    .eq('id', appointmentId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

const checkAndMarkNoShow = async (appointmentId) => {
  const { data: appointment, error: appointmentError } = await supabase
    .from('appointments')
    .select('*')
    .eq('id', appointmentId)
    .single();

  if (appointmentError || !appointment) {
    throw new Error('Appointment not found');
  }

  if (appointment.checked_in === true) {
    return {
      message: 'Appointment already checked in',
      appointment
    };
  }

  if (appointment.status === 'cancelled') {
    return {
      message: 'Appointment is cancelled',
      appointment
    };
  }

  if (appointment.status === 'no_show') {
    return {
      message: 'Appointment already marked as no_show',
      appointment
    };
  }

  const appointmentDateTime = new Date(
    `${appointment.appointment_date}T${appointment.appointment_start}`
  );

  const graceTime = new Date(appointmentDateTime.getTime() + 10 * 60 * 1000);
  const now = new Date();

  if (now < graceTime) {
    return {
      message: 'Grace period not exceeded yet',
      appointment
    };
  }

  const { data: updatedAppointment, error: updateError } = await supabase
    .from('appointments')
    .update({
      status: 'no_show',
      no_show_marked: true
    })
    .eq('id', appointmentId)
    .select()
    .single();

  if (updateError) {
    throw new Error(updateError.message);
  }

  return {
    message: 'Appointment marked as no_show',
    appointment: updatedAppointment
  };
};

const getOtherAppointments = async (barberId, date) => {
  const { data, error } = await supabase
    .from('appointments')
    .select(`
      id,
      barber_id,
      customer_id,
      service_id,
      appointment_date,
      appointment_start,
      appointment_end,
      status,
      customers (
        cus_name
      ),
      services (
        service_name
      )
    `)
    .eq('barber_id', barberId)
    .gt('appointment_date', date)
    .order('appointment_date', { ascending: true })
    .order('appointment_start', { ascending: true });

  if (error) {
    throw error;
  }

  return data || [];
};



module.exports = {
  createAppointment,
  cancelAppointment,
  getAppointmentsByDate,
  confirmAppointment,
  markAppointmentNoShow,
  markReminderSent,
  getAppointmentsDetailsByDate,
  checkInAppointment,
  checkAndMarkNoShow,
  getOtherAppointments
};