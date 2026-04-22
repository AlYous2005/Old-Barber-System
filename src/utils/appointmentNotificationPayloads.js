const formatTimeTo12Hour = (timeString) => {
  const [hours, minutes] = timeString.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const normalizedHours = hours % 12 || 12;

  return `${normalizedHours}:${String(minutes).padStart(2, '0')} ${period}`;
};

const formatDateToReadableArabic = (dateString) => {
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  return new Intl.DateTimeFormat('ar', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
};

const NOTIFICATION_TEMPLATES = {
  new_appointment_booked: {
    title: '🟢 موعد جديد',
    getBody: ({ formattedAppointmentDate, formattedAppointmentTime }) =>
      `تم حجز موعد جديد بتاريخ ${formattedAppointmentDate} الساعة ${formattedAppointmentTime}`,
    getTag: (appointmentId) => `new-appointment-${appointmentId}`,
  },

  appointment_cancelled: {
    title: '🔴 تم إلغاء موعد',
    getBody: ({ formattedAppointmentDate, formattedAppointmentTime }) =>
      `تم إلغاء موعد بتاريخ ${formattedAppointmentDate} الساعة ${formattedAppointmentTime}`,
    getTag: (appointmentId) => `appointment-cancelled-${appointmentId}`,
  },

  late_grace_expired: {
  title: '🟠 انتهت مهلة التأخير',
  getBody: ({ customerName, formattedAppointmentTime }) =>
    `انتهت مهلة تأخير الزبون ${customerName || 'الزبون'} لموعد الساعة ${formattedAppointmentTime}\nهل تريد تحديد حالة الموعد؟ سيتم تحديده تلقائيًا إلى تم الحضور ما لم تحدده أنت.`,
  getTag: (appointmentId) => `late-grace-${appointmentId}`,
},
};

const buildAppointmentNotificationPayload = ({
  type,
  appointmentId,
  appointmentDate,
  appointmentStart,
  extraData = {},
}) => {
  const template = NOTIFICATION_TEMPLATES[type];

  if (!template) {
    throw new Error(`Unsupported notification type: ${type}`);
  }

  const formattedAppointmentTime = formatTimeTo12Hour(appointmentStart);
  const formattedAppointmentDate = formatDateToReadableArabic(appointmentDate);

  return JSON.stringify({
    title: template.title,
    body: template.getBody({
     formattedAppointmentDate,
     formattedAppointmentTime,
      ...extraData,
     }),
    type,
    appointmentId,
    url: '/appointments',
    tag: template.getTag(appointmentId),
    ...extraData,
  });
};

module.exports = {
  formatTimeTo12Hour,
  formatDateToReadableArabic,
  NOTIFICATION_TEMPLATES,
  buildAppointmentNotificationPayload,
};