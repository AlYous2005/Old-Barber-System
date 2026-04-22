const {
  createAppointment,
  cancelAppointment,
  getAppointmentsByDate,
  confirmAppointment,
  markAppointmentNoShow,
  markReminderSent,
  getAppointmentsDetailsByDate,
  checkInAppointment,
  checkAndMarkNoShow,
  getOtherAppointments: getOtherAppointmentsService,
} = require('../services/appointmentService');

const {
  buildAppointmentNotificationPayload,
} = require('../utils/appointmentNotificationPayloads');

const webPush = require('web-push');
const supabase = require('../config/supabase');

webPush.setVapidDetails(
  process.env.VAPID_SUBJECT || 'mailto:admin@example.com',
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);



const sendNewAppointmentPushNotification = async ({
  barberId,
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
    return;
  }

  const payload = buildAppointmentNotificationPayload({
  type: 'new_appointment_booked',
  appointmentId,
  appointmentDate,
  appointmentStart,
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
};


const sendCancellationPushNotification = async ({
  barberId,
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
    return;
  }

  const formattedAppointmentTime = formatTimeTo12Hour(appointmentStart);
  const formattedAppointmentDate = formatDateToReadableArabic(appointmentDate);

  const payload = JSON.stringify({
    title: 'تم إلغاء موعد',
    body: `تم إلغاء موعد بتاريخ ${formattedAppointmentDate} الساعة ${formattedAppointmentTime}`,
    type: 'appointment_cancelled',
    appointmentId,
    url: '/appointments',
    tag: `appointment-cancelled-${appointmentId}`,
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
};




const createAppointmentController = async (req, res) => {
  try {
    const {
      barber_id,
      customer_id,
      service_id,
      appointment_date,
      appointment_start,
      status,
      no_show_marked,
      reminder_sent
    } = req.body;

    if (
      !barber_id ||
      !customer_id ||
      !service_id ||
      !appointment_date ||
      !appointment_start ||
      !status
    ) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    const appointment = await createAppointment({
      barber_id,
      customer_id,
      service_id,
      appointment_date,
      appointment_start,
      status,
      no_show_marked: no_show_marked ?? false,
      reminder_sent: reminder_sent ?? false
    });

    try {
      await sendNewAppointmentPushNotification({
     barberId: barber_id,
     appointmentId: appointment.id,
     appointmentDate: appointment_date,
     appointmentStart: appointment_start,
     });
    } catch (pushError) {
      console.error('New appointment push notification error:', pushError);
    }

    return res.status(201).json({
      success: true,
      data: appointment
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const cancelAppointmentController = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await cancelAppointment(id);

  

    return res.json({
      success: true,
      data: appointment
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const getAppointmentsByDateController = async (req, res) => {
  try {
    const { barberId, date } = req.query;

    if (!barberId || !date) {
      return res.status(400).json({
        success: false,
        error: 'barberId and date are required'
      });
    }

    const appointments = await getAppointmentsByDate(barberId, date);

    return res.json({
      success: true,
      data: appointments
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const confirmAppointmentController = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await confirmAppointment(id);

    return res.json({
      success: true,
      data: appointment
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const markAppointmentNoShowController = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await markAppointmentNoShow(id);

    return res.json({
      success: true,
      data: appointment
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const markReminderSentController = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await markReminderSent(id);

    return res.json({
      success: true,
      data: appointment
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const getAppointmentsDetailsByDateController = async (req, res) => {
  try {
    const { barberId, date } = req.query;

    if (!barberId || !date) {
      return res.status(400).json({
        success: false,
        error: 'barberId and date are required'
      });
    }

    const appointments = await getAppointmentsDetailsByDate(barberId, date);

    return res.json({
      success: true,
      data: appointments
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const checkInAppointmentController = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await checkInAppointment(id);

    return res.json({
      success: true,
      data: appointment
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const checkNoShowController = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await checkAndMarkNoShow(id);

    return res.json({
      success: true,
      message: result.message,
      data: result.appointment
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

const getOtherAppointments = async (req, res) => {
  try {
    const barberId = Number(req.query.barberId);
    const date = req.query.date;

    if (!barberId || !date) {
      return res.status(400).json({
        success: false,
        message: 'barberId and date are required',
      });
    }

    const data = await getOtherAppointmentsService(barberId, date);

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('getOtherAppointments controller error:', error);
    return res.status(500).json({
      success: false,
      message: 'فشل في جلب الحجوزات الأخرى',
    });
  }
};

module.exports = {
  createAppointmentController,
  cancelAppointmentController,
  getAppointmentsByDateController,
  confirmAppointmentController,
  markAppointmentNoShowController,
  markReminderSentController,
  getAppointmentsDetailsByDateController,
  checkInAppointmentController,
  checkNoShowController,
  getOtherAppointments,
};