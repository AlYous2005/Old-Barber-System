/**
 * أدوات لتحديد الموعد «الحالي» (ضمن نافذة الوقت) والموعد «التالي» ليوم محدد.
 */

function normalizeTimePart(timeField) {
  if (timeField == null) return '12:00:00';
  const s = String(timeField).trim();
  if (s.length >= 8) return s.slice(0, 8);
  if (s.length === 5) return `${s}:00`;
  return '12:00:00';
}

export function parseAppointmentDateTime(dateYmd, timeField) {
  if (!dateYmd) return null;
  const t = normalizeTimePart(timeField);
  const d = new Date(`${dateYmd}T${t}`);
  return Number.isNaN(d.getTime()) ? null : d;
}

/**
 * @param {Array} appointments — من لوحة التحكم (مواعيد اليوم)
 * @param {Date} now
 * @param {string} todayYmd — YYYY-MM-DD
 */
export function pickCurrentAndUpcoming(appointments, now, todayYmd) {
  const rows = (appointments || [])
    .map((a) => {
      const day = a.appointmentDate || todayYmd;
      const start = parseAppointmentDateTime(day, a.startTime);
      const end = parseAppointmentDateTime(day, a.endTime);
      if (!start || !end || end <= start) return null;
      if (day !== todayYmd) return null;
      if (a.status === 'cancelled' || a.status === 'no_show') return null;
      return { raw: a, start, end };
    })
    .filter(Boolean)
    .sort((x, y) => x.start - y.start);

  let current = null;
  for (const row of rows) {
    if (now >= row.start && now <= row.end) {
      current = row.raw;
      break;
    }
  }

  let upcoming = null;
  for (const row of rows) {
    if (row.start > now) {
      upcoming = row.raw;
      break;
    }
  }

  return { current, upcoming };
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

/**
 * عدّاد حي لنافذة الموعد: المتبقي حتى النهاية أثناء الجلسة، أو المتبقي حتى البداية قبلها.
 * @returns {{ primary: string, secondary?: string }}
 */
export function formatLiveAppointmentClock(now, startDate, endDate) {
  if (!startDate || !endDate || Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return { primary: '—' };
  }
  if (now < startDate) {
    const ms = startDate - now;
    return { primary: formatMsCountdown(ms), secondary: 'حتى البدء' };
  }
  if (now > endDate) {
    return { primary: 'انتهى', secondary: '' };
  }
  const ms = endDate - now;
  return { primary: formatMsCountdown(ms), secondary: 'متبقٍ في الموعد' };
}

function formatMsCountdown(ms) {
  if (ms <= 0) return '00:00';
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h}:${pad2(m)}:${pad2(s)}`;
  return `${pad2(m)}:${pad2(s)}`;
}

export function formatTimeUntil(startDate, locale = 'ar') {
  if (!startDate || Number.isNaN(startDate.getTime())) return '';
  const ms = startDate - Date.now();
  if (ms <= 0) return 'الآن';
  const mins = Math.round(ms / 60000);
  if (mins < 1) return 'خلال أقل من دقيقة';
  if (mins < 60) return `خلال ${mins} دقيقة`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (locale === 'ar') {
    if (m === 0) return `خلال ${h} ساعة`;
    return `خلال ${h} س و${m} د`;
  }
  return `in ${mins} min`;
}

export function timelineStatusLabel(status, { isActiveWindow }) {
  if (isActiveWindow) {
    if (status === 'confirmed') return 'جارية';
    if (status === 'booked') return 'قيد الانتظار';
    if (status === 'done') return 'منتهية ضمن الوقت';
    return 'نشطة';
  }
  if (status === 'confirmed') return 'مؤكد';
  if (status === 'booked') return 'محجوز';
  if (status === 'done') return 'منجز';
  return 'قادم';
}
