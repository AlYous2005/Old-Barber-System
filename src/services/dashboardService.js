const webPush = require('web-push');
const supabase = require('../config/supabase');

const {
  buildAppointmentNotificationPayload,
} = require('../utils/appointmentNotificationPayloads');

webPush.setVapidDetails(
  process.env.VAPID_SUBJECT || 'mailto:admin@example.com',
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);


const getTodaySummary = async (barberId, date) => {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .eq('barber_id', barberId)
    .eq('appointment_date', date);

  if (error) {
    throw new Error(error.message);
  }

  const total_appointments = data.length;
  const booked_count = data.filter(item => item.status === 'booked').length;
  const confirmed_count = data.filter(item => item.status === 'confirmed').length;
  const cancelled_count = data.filter(item => item.status === 'cancelled').length;
  const no_show_count = data.filter(item => item.status === 'no_show').length;
  const reminder_sent_count = data.filter(item => item.reminder_sent === true).length;

  return {
    barber_id: Number(barberId),
    date,
    total_appointments,
    booked_count,
    confirmed_count,
    cancelled_count,
    no_show_count,
    reminder_sent_count
  };
};
const markDueReminders = async () => {
  const { data: appointments, error } = await supabase
    .from('appointments')
    .select('*')
    .in('status', ['booked', 'confirmed'])
    .eq('reminder_sent', false);

  if (error) {
    throw new Error(error.message);
  }

  const now = new Date();
  const updatedAppointments = [];

  for (const appointment of appointments) {
    const appointmentDateTime = new Date(
      `${appointment.appointment_date}T${appointment.appointment_start}`
    );

    const diffInMinutes = (appointmentDateTime.getTime() - now.getTime()) / (1000 * 60);

    if (diffInMinutes <= 30 && diffInMinutes >= 0) {
      const { data: updated, error: updateError } = await supabase
        .from('appointments')
        .update({ reminder_sent: true })
        .eq('id', appointment.id)
        .select()
        .single();

      if (!updateError && updated) {
        updatedAppointments.push(updated);
      }
    }
  }

  return {
    total_checked: appointments.length,
    total_marked: updatedAppointments.length,
    appointments: updatedAppointments
  };
};

const formatLocalYMD = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const getRangeBounds = (range, dayDateStr) => {
  if (range === 'day') {
    const d =
      dayDateStr && /^\d{4}-\d{2}-\d{2}$/.test(String(dayDateStr))
        ? String(dayDateStr)
        : formatLocalYMD(new Date());
    return { startStr: d, endStr: d };
  }

  const end = new Date();
  end.setHours(12, 0, 0, 0);
  const start = new Date(end);
  if (range === 'week') {
    start.setDate(start.getDate() - 6);
  } else if (range === 'month') {
    start.setDate(start.getDate() - 29);
  } else if (range === 'year') {
    start.setDate(start.getDate() - 364);
  } else {
    start.setDate(start.getDate() - 6);
  }
  return {
    startStr: formatLocalYMD(start),
    endStr: formatLocalYMD(end),
  };
};

const customerNameFromRow = (row) => {
  const c = row?.customers;
  if (!c) return '—';
  if (Array.isArray(c)) return c[0]?.cus_name || '—';
  return c.cus_name || '—';
};

const sendLateGracePushNotification = async ({
  barberId,
  customerName,
  appointmentId,
  appointmentDate,
  appointmentStart,
}) => {
  const { data: subscriptions, error } = await supabase
    .from('push_subscriptions')
    .select('*')
    .eq('barber_id', barberId)
    .eq('is_active', true);

  if (error) {
    throw new Error(error.message);
  }

  if (!subscriptions || subscriptions.length === 0) {
    return {
      successCount: 0,
      totalSubscriptions: 0,
    };
  }

  const safeCustomerName = customerName || 'الزبون';

const payload = buildAppointmentNotificationPayload({
  type: 'late_grace_expired',
  appointmentId,
  appointmentDate,
  appointmentStart,
  extraData: {
    customerName: safeCustomerName,
    barberId,
    apiBaseUrl: process.env.PUBLIC_BACKEND_URL || '',
  },
});

  const results = await Promise.allSettled(
    subscriptions.map((subscription) => {
      const pushSubscription = {
        endpoint: subscription.endpoint,
        keys: {
          p256dh: subscription.p256dh,
          auth: subscription.auth,
        },
      };

      return webPush.sendNotification(pushSubscription, payload);
    })
  );

  const failedSubscriptions = results
    .map((result, index) => ({ result, subscription: subscriptions[index] }))
    .filter(({ result }) => result.status === 'rejected');

  for (const item of failedSubscriptions) {
    const statusCode = item.result.reason?.statusCode || null;

    if (statusCode === 404 || statusCode === 410) {
      await supabase
        .from('push_subscriptions')
        .update({
          is_active: false,
          updated_at: new Date().toISOString(),
        })
        .eq('id', item.subscription.id);
    }
  }

  const successCount = results.filter(
    (result) => result.status === 'fulfilled'
  ).length;

  return {
    successCount,
    totalSubscriptions: subscriptions.length,
  };
};

const getAchievementsSummary = async (barberId, range, statusFilter, dayDateStr = null) => {
  const { startStr, endStr } = getRangeBounds(range, dayDateStr);

  const { data: rows, error } = await supabase
    .from('appointments')
    .select(
      `
      id,
      appointment_date,
      appointment_start,
      appointment_end,
      status,
      service_id,
      customers (
        cus_name
      ),
      services (
        id,
        service_name,
        service_price
      )
    `
    )
    .eq('barber_id', barberId)
    .gte('appointment_date', startStr)
    .lte('appointment_date', endStr)
    .order('appointment_date', { ascending: false })
    .order('appointment_start', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const appointments = rows || [];

  const priceOf = (row) => {
    const p = row?.services?.service_price;
    if (p === null || p === undefined) return 0;
    const n = Number(p);
    return Number.isNaN(n) ? 0 : n;
  };

  const byStatus = (s) => appointments.filter((a) => a.status === s);

  const doneList = byStatus('done');
  const cancelledList = byStatus('cancelled');
  const noShowList = byStatus('no_show');

  const doneCount = doneList.length;
  const cancelledCount = cancelledList.length;
  const noShowCount = noShowList.length;
  const totalAll = appointments.length;

  const estimatedCompletedRevenue = doneList.reduce((sum, a) => sum + priceOf(a), 0);
  const estimatedLostRevenue = [...cancelledList, ...noShowList].reduce(
    (sum, a) => sum + priceOf(a),
    0
  );

  const completionRate =
    totalAll > 0 ? Math.round((doneCount / totalAll) * 1000) / 10 : 0;

  const distDenom = totalAll > 0 ? totalAll : 1;
  const distribution = {
    donePercentage: Math.round((doneCount / distDenom) * 1000) / 10,
    cancelledPercentage: Math.round((cancelledCount / distDenom) * 1000) / 10,
    noShowPercentage: Math.round((noShowCount / distDenom) * 1000) / 10,
  };

  let listFiltered = appointments;
  if (statusFilter === 'done') listFiltered = doneList;
  else if (statusFilter === 'cancelled') listFiltered = cancelledList;
  else if (statusFilter === 'no_show') listFiltered = noShowList;

  const countTopService = (statuses) => {
    const map = {};
    appointments
      .filter((a) => statuses.includes(a.status))
      .forEach((a) => {
        const name = a.services?.service_name || 'غير معروف';
        map[name] = (map[name] || 0) + 1;
      });
    let best = null;
    let max = -1;
    Object.entries(map).forEach(([serviceName, count]) => {
      if (count > max) {
        max = count;
        best = { serviceName, count };
      }
    });
    return best;
  };

  const topInsights = {
    mostCompletedService: countTopService(['done']),
    mostCancelledService: countTopService(['cancelled']),
    mostNoShowService: countTopService(['no_show']),
  };

  const appointmentsOut = listFiltered.map((a) => ({
    id: a.id,
    appointmentDate: a.appointment_date,
    appointmentStart: a.appointment_start,
    appointmentEnd: a.appointment_end,
    status: a.status,
    customerName: customerNameFromRow(a),
    serviceName: a.services?.service_name || '—',
    servicePrice: priceOf(a),
  }));

  return {
    range: { start: startStr, end: endStr, key: range },
    summary: {
      totalAppointments: totalAll,
      doneCount,
      cancelledCount,
      noShowCount,
      completionRate,
      estimatedCompletedRevenue,
      estimatedLostRevenue,
    },
    distribution,
    topInsights,
    appointments: appointmentsOut,
  };
};

const runNoShowCheck = async () => {
  const { data: appointments, error } = await supabase
    .from('appointments')
    .select(`
      id,
      barber_id,
      customer_id,
      appointment_date,
      appointment_start,
      status,
      no_show_marked,
      checked_in,
      late_grace_alert_sent,
      customers (
        cus_name
      )
    `)
    .in('status', ['booked', 'confirmed'])
    .eq('no_show_marked', false)
    .eq('late_grace_alert_sent', false);

  if (error) {
    throw new Error(error.message);
  }

  const now = new Date();
  const alertedAppointments = [];

  for (const appointment of appointments) {
    if (appointment.checked_in === true) {
      continue;
    }

    const { data: barberSettings, error: barberSettingsError } = await supabase
      .from('barber_settings')
      .select('late_grace_minutes')
      .eq('barber_id', appointment.barber_id)
      .maybeSingle();

    if (barberSettingsError) {
      throw new Error(barberSettingsError.message);
    }

    const lateGraceMinutes = Number(
      barberSettings?.late_grace_minutes ?? 10
    );

    const appointmentDateTime = new Date(
      `${appointment.appointment_date}T${appointment.appointment_start}`
    );

    const graceTime = new Date(
      appointmentDateTime.getTime() + lateGraceMinutes * 60 * 1000
    );

    if (now < graceTime) {
      continue;
    }

    const customerName = customerNameFromRow(appointment);

    const { data: reservedAppointment, error: reserveError } = await supabase
  .from('appointments')
  .update({
    late_grace_alert_sent: true,
  })
  .eq('id', appointment.id)
  .eq('late_grace_alert_sent', false)
  .select()
  .maybeSingle();

if (reserveError) {
  throw new Error(reserveError.message);
}

if (!reservedAppointment) {
  continue;
}

const pushResult = await sendLateGracePushNotification({
  barberId: appointment.barber_id,
  customerName,
  appointmentId: appointment.id,
  appointmentDate: appointment.appointment_date,
  appointmentStart: appointment.appointment_start,
});

if (pushResult.successCount > 0 || pushResult.totalSubscriptions === 0) {
  alertedAppointments.push(reservedAppointment);
}
  }

  return {
    total_checked: appointments.length,
    total_alerted: alertedAppointments.length,
    appointments: alertedAppointments,
  };
};

const runAutoCompleteAfterAppointmentEnd = async () => {
  const { data: appointments, error } = await supabase
    .from('appointments')
    .select(`
      id,
      appointment_date,
      appointment_end,
      status,
      checked_in,
      no_show_marked
    `)
    .in('status', ['booked', 'confirmed'])
    .eq('checked_in', false)
    .eq('no_show_marked', false);

  if (error) {
    throw new Error(error.message);
  }

  const now = new Date();
  const updatedAppointments = [];

  for (const appointment of appointments) {
    const appointmentEndDateTime = new Date(
      `${appointment.appointment_date}T${appointment.appointment_end}`
    );

    if (now < appointmentEndDateTime) {
      continue;
    }

    const { data: updated, error: updateError } = await supabase
      .from('appointments')
      .update({
        checked_in: true,
        status: 'done',
      })
      .eq('id', appointment.id)
      .in('status', ['booked', 'confirmed'])
      .eq('checked_in', false)
      .eq('no_show_marked', false)
      .select()
      .maybeSingle();

    if (updateError) {
      throw new Error(updateError.message);
    }

    if (updated) {
      updatedAppointments.push(updated);
    }
  }

  return {
    total_checked: appointments.length,
    total_completed: updatedAppointments.length,
    appointments: updatedAppointments,
  };
};

module.exports = {
  getTodaySummary,
  getAchievementsSummary,
  markDueReminders,
  runNoShowCheck,
  runAutoCompleteAfterAppointmentEnd
};