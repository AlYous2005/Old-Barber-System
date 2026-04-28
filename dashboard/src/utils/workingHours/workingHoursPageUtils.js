const dayNamesByNumber = {
  0: 'الأحد',
  1: 'الإثنين',
  2: 'الثلاثاء',
  3: 'الأربعاء',
  4: 'الخميس',
  5: 'الجمعة',
  6: 'السبت',
};

const dayNamesByString = {
  sunday: 'الأحد',
  monday: 'الإثنين',
  tuesday: 'الثلاثاء',
  wednesday: 'الأربعاء',
  thursday: 'الخميس',
  friday: 'الجمعة',
  saturday: 'السبت',
};

export function getDayName(dayOfWeek) {
  if (dayOfWeek === null || dayOfWeek === undefined) return 'غير معروف';

  if (typeof dayOfWeek === 'number' || /^[0-6]$/.test(String(dayOfWeek))) {
    return dayNamesByNumber[String(dayOfWeek)] || String(dayOfWeek);
  }

  return dayNamesByString[String(dayOfWeek).toLowerCase()] || String(dayOfWeek);
}

export function normalizeTimeForInput(time) {
  if (!time) return '';
  return String(time).slice(0, 5);
}

export function normalizeTimeForDb(time) {
  if (!time) return null;
  return time.length === 5 ? `${time}:00` : time;
}

export function formatTime12Hour(time) {
  if (!time) return '--:--';

  const cleanTime = String(time).slice(0, 5);
  const [hourStr, minuteStr] = cleanTime.split(':');

  let hour = Number(hourStr);
  const minute = minuteStr;
  const period = hour >= 12 ? 'PM' : 'AM';

  hour = hour % 12;
  if (hour === 0) hour = 12;

  return `${hour}:${minute} ${period}`;
}