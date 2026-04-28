export function formatTime12Hour(time) {
  if (!time) return '—';
  const cleanTime = String(time).slice(0, 5);
  const [hourStr, minuteStr] = cleanTime.split(':');
  let hour = Number(hourStr);
  const minute = minuteStr || '00';
  const period = hour >= 12 ? 'م' : 'ص';
  hour = hour % 12;
  if (hour === 0) hour = 12;
  return `${hour}:${minute} ${period}`;
}

export const STATUS_LABELS = {
  done: 'منجز',
  cancelled: 'ملغى',
  no_show: 'عدم حضور',
  booked: 'محجوز',
  confirmed: 'مؤكد',
};

export const RANGE_OPTIONS = [
  { value: 'week', label: 'آخر أسبوع' },
  { value: 'month', label: 'آخر شهر' },
  { value: 'year', label: 'آخر سنة' },
  { value: 'day', label: 'تاريخ محدد' },
];

export function localYmdToday() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().split('T')[0];
}

export const STATUS_FILTERS = [
  { value: 'all', label: 'الكل' },
  { value: 'done', label: 'منجزة' },
  { value: 'cancelled', label: 'ملغاة' },
  { value: 'no_show', label: 'عدم حضور' },
];

export function statusBadgeStyle(st) {
  if (st === 'done') return { background: '#ecfdf5', color: '#047857' };
  if (st === 'cancelled') return { background: '#fef2f2', color: '#b91c1c' };
  if (st === 'no_show') return { background: '#f5f3ff', color: '#6d28d9' };
  return { background: '#f1f5f9', color: '#475569' };
}