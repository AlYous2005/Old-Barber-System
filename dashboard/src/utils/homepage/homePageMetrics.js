export function filterAppointmentsByMetric(appointments, selectedMetric) {
  if (selectedMetric === 'all') return appointments;
  if (selectedMetric === 'confirmed') {
    return appointments.filter((item) => item.status === 'confirmed');
  }
  if (selectedMetric === 'cancelled') {
    return appointments.filter((item) => item.status === 'cancelled');
  }
  if (selectedMetric === 'no_show') {
    return appointments.filter((item) => item.status === 'no_show');
  }
  if (selectedMetric === 'done') {
    return appointments.filter((item) => item.status === 'done');
  }
  return appointments;
}

export function appointmentListTitleForMetric(selectedMetric) {
  if (selectedMetric === 'all') return 'كل مواعيد اليوم';
  if (selectedMetric === 'confirmed') return 'المواعيد المؤكدة';
  if (selectedMetric === 'cancelled') return 'المواعيد الملغية';
  if (selectedMetric === 'no_show') return 'مواعيد عدم الحضور';
  if (selectedMetric === 'done') return 'المواعيد المنجزة';
  return 'مواعيد اليوم';
}